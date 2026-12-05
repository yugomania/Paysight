/**
 * Authentication, Cookie Security & Route Handler Tests
 *
 * Run with: npm test
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import {
  buildApiUrl,
  sanitizeNextParam,
  validateSignInForm,
  validateSignUpForm,
  validatePasswordMatch,
} from "../src/lib/auth/validation";
import {
  buildAuthCookieOptions,
  getAppOrigin,
  isSecureCookieRequest,
  mapSupabaseAuthError,
} from "../src/lib/supabase/config";
import { POST as signupPost } from "../src/app/api/auth/signup/route";
import { POST as loginPost } from "../src/app/api/auth/login/route";
import { POST as logoutPost } from "../src/app/api/auth/logout/route";
import { GET as meGet } from "../src/app/api/auth/me/route";
import { resetRateLimitsForTests } from "../src/lib/security/rate-limit";

describe("Sign Up Form Validation", () => {
  it("rejects empty name when provided", () => {
    assert.equal(
      validateSignUpForm("user@example.com", "password1", "password1", ""),
      "Full name is required."
    );
  });

  it("rejects empty email", () => {
    assert.equal(
      validateSignUpForm("", "password1", "password1", "Alex Morgan"),
      "Email is required."
    );
  });

  it("rejects invalid email format", () => {
    assert.equal(
      validateSignUpForm("not-an-email", "password1", "password1", "Alex Morgan"),
      "Please enter a valid email address."
    );
  });

  it("rejects empty password", () => {
    assert.equal(
      validateSignUpForm("user@example.com", "", "", "Alex Morgan"),
      "Password is required."
    );
  });

  it("rejects password shorter than 8 characters", () => {
    assert.equal(
      validateSignUpForm("user@example.com", "short1", "short1", "Alex Morgan"),
      "Password must be at least 8 characters."
    );
  });

  it("rejects weak password without letter and number", () => {
    assert.equal(
      validateSignUpForm("user@example.com", "onlyletters", "onlyletters", "Alex Morgan"),
      "Password must include at least one letter and one number."
    );
  });

  it("rejects mismatched passwords", () => {
    assert.equal(
      validateSignUpForm("user@example.com", "password1", "different2", "Alex Morgan"),
      "Passwords do not match."
    );
  });

  it("accepts valid registration data", () => {
    assert.equal(
      validateSignUpForm("user@example.com", "securePass1", "securePass1", "Alex Morgan"),
      null
    );
  });
});

describe("Sign In Form Validation", () => {
  it("rejects empty email", () => {
    assert.equal(validateSignInForm("", "password"), "Email is required.");
  });

  it("rejects invalid email format", () => {
    assert.equal(
      validateSignInForm("bad-email", "password"),
      "Please enter a valid email address."
    );
  });

  it("rejects empty password", () => {
    assert.equal(
      validateSignInForm("user@example.com", ""),
      "Password is required."
    );
  });

  it("accepts valid credentials format", () => {
    assert.equal(
      validateSignInForm("user@example.com", "anypassword"),
      null
    );
  });
});

describe("Password Mismatch Validation", () => {
  it("detects password mismatch", () => {
    assert.equal(
      validatePasswordMatch("pass1", "pass2"),
      "Passwords do not match."
    );
  });

  it("passes when passwords match", () => {
    assert.equal(validatePasswordMatch("samePass1", "samePass1"), null);
  });
});

describe("Redirect Safety & API URL Helper", () => {
  it("allows safe relative paths", () => {
    assert.equal(sanitizeNextParam("/dashboard"), "/dashboard");
    assert.equal(sanitizeNextParam("/dashboard/invoices"), "/dashboard/invoices");
  });

  it("blocks protocol-relative and external URLs", () => {
    assert.equal(sanitizeNextParam("//evil.com"), "/dashboard");
    assert.equal(sanitizeNextParam("https://evil.com"), "/dashboard");
    assert.equal(sanitizeNextParam(null), "/dashboard");
  });

  it("uses relative paths by default without hardcoded localhost", () => {
    const prev = process.env.NEXT_PUBLIC_API_BASE_URL;
    delete process.env.NEXT_PUBLIC_API_BASE_URL;
    try {
      assert.equal(buildApiUrl("/api/auth/login"), "/api/auth/login");
      process.env.NEXT_PUBLIC_API_BASE_URL = "https://paysight.onrender.com/";
      assert.equal(
        buildApiUrl("/api/auth/login"),
        "https://paysight.onrender.com/api/auth/login"
      );
    } finally {
      if (prev === undefined) delete process.env.NEXT_PUBLIC_API_BASE_URL;
      else process.env.NEXT_PUBLIC_API_BASE_URL = prev;
    }
  });
});

describe("Cookie Security, Origin Resolution & Error Mapping", () => {
  it("forces httpOnly, sameSite lax, and HTTPS-aware secure cookie flags", () => {
    const prodOpts = buildAuthCookieOptions({ maxAge: 3600 }, true);
    assert.equal(prodOpts.httpOnly, true);
    assert.equal(prodOpts.sameSite, "lax");
    assert.equal(prodOpts.secure, true);
    assert.equal(prodOpts.path, "/");

    const localOpts = buildAuthCookieOptions({ httpOnly: false }, false);
    assert.equal(localOpts.httpOnly, true);
    assert.equal(localOpts.secure, false);
  });

  it("detects proxy HTTPS and Render public origin correctly", () => {
    const req = new NextRequest("http://localhost:10000/api/auth/signup", {
      headers: {
        "x-forwarded-proto": "https",
        "x-forwarded-host": "paysight.onrender.com",
      },
    });
    assert.equal(isSecureCookieRequest(req), true);
    assert.equal(getAppOrigin(req), "https://paysight.onrender.com");
  });

  it("maps DNS/network errors, duplicate accounts, and bad credentials clearly", () => {
    const dnsErr = new Error("fetch failed");
    (dnsErr as Error & { cause?: { code: string } }).cause = { code: "ENOTFOUND" };
    assert.equal(mapSupabaseAuthError(dnsErr).status, 503);

    assert.equal(mapSupabaseAuthError(new Error("Invalid login credentials")).status, 401);
    assert.equal(mapSupabaseAuthError(new Error("Email not confirmed")).status, 403);
    assert.equal(mapSupabaseAuthError(new Error("User already registered")).status, 409);
  });
});

describe("Auth API Route Handlers (/api/auth/*)", () => {
  it("POST /api/auth/signup returns 400 on invalid input and 503 when Supabase is missing", async () => {
    resetRateLimitsForTests();
    const badRes = await signupPost(
      new NextRequest("https://paysight.onrender.com/api/auth/signup", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "10.0.1.1" },
        body: JSON.stringify({ name: "A", email: "bad", password: "123", confirmPassword: "456" }),
      })
    );
    assert.equal(badRes.status, 400);

    const prevUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const prevKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    try {
      const unconfigured = await signupPost(
        new NextRequest("https://paysight.onrender.com/api/auth/signup", {
          method: "POST",
          headers: { "content-type": "application/json", "x-forwarded-for": "10.0.1.2" },
          body: JSON.stringify({
            name: "Alex Morgan",
            email: "alex@example.com",
            password: "Password1",
            confirmPassword: "Password1",
          }),
        })
      );
      assert.equal(unconfigured.status, 503);
    } finally {
      if (prevUrl !== undefined) process.env.NEXT_PUBLIC_SUPABASE_URL = prevUrl;
      if (prevKey !== undefined) process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = prevKey;
    }
  });

  it("POST /api/auth/signup handles duplicate email (obfuscated identities=[]) with 409", async () => {
    resetRateLimitsForTests();
    const prevUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const prevKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    const origFetch = globalThis.fetch;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test_key";
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({
          id: "user-123",
          email: "alex@example.com",
          identities: [],
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );

    try {
      const res = await signupPost(
        new NextRequest("https://paysight.onrender.com/api/auth/signup", {
          method: "POST",
          headers: { "content-type": "application/json", "x-forwarded-for": "10.0.1.3" },
          body: JSON.stringify({
            name: "Alex Morgan",
            email: "alex@example.com",
            password: "Password1",
            confirmPassword: "Password1",
          }),
        })
      );
      assert.equal(res.status, 409);
      const data = await res.json();
      assert.match(data.error, /already exists/i);
    } finally {
      globalThis.fetch = origFetch;
      if (prevUrl === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      else process.env.NEXT_PUBLIC_SUPABASE_URL = prevUrl;
      if (prevKey === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
      else process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = prevKey;
    }
  });

  it("POST /api/auth/login returns 401 for wrong password and 200 on valid login", async () => {
    resetRateLimitsForTests();
    const prevUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const prevKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    const origFetch = globalThis.fetch;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test_key";

    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({
          error: "invalid_grant",
          error_description: "Invalid login credentials",
        }),
        { status: 400, headers: { "content-type": "application/json" } }
      );

    try {
      const badLogin = await loginPost(
        new NextRequest("https://paysight.onrender.com/api/auth/login", {
          method: "POST",
          headers: { "content-type": "application/json", "x-forwarded-for": "10.0.1.4" },
          body: JSON.stringify({
            email: "alex@example.com",
            password: "WrongPassword1",
          }),
        })
      );
      assert.equal(badLogin.status, 401);

      globalThis.fetch = async () =>
        new Response(
          JSON.stringify({
            access_token: "header.payload.sig",
            token_type: "bearer",
            expires_in: 3600,
            refresh_token: "refresh-token",
            user: {
              id: "user-123",
              email: "alex@example.com",
              user_metadata: { full_name: "Alex Morgan" },
            },
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        );

      const goodLogin = await loginPost(
        new NextRequest("https://paysight.onrender.com/api/auth/login", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-forwarded-for": "10.0.1.5",
            "x-forwarded-proto": "https",
          },
          body: JSON.stringify({
            email: "alex@example.com",
            password: "Password1",
            next: "/dashboard",
          }),
        })
      );
      assert.equal(goodLogin.status, 200);
      const json = await goodLogin.json();
      assert.equal(json.redirectTo, "/dashboard");
      assert.equal(json.user.email, "alex@example.com");
      const setCookie = goodLogin.headers.get("set-cookie") ?? "";
      assert.match(setCookie, /HttpOnly/i);
      assert.match(setCookie, /SameSite=lax/i);
      assert.match(setCookie, /Secure/i);
    } finally {
      globalThis.fetch = origFetch;
      if (prevUrl === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      else process.env.NEXT_PUBLIC_SUPABASE_URL = prevUrl;
      if (prevKey === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
      else process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = prevKey;
    }
  });

  it("GET /api/auth/me returns 401 when unauthenticated and POST /api/auth/logout succeeds", async () => {
    const prevUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const prevKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test_key";

    try {
      const meRes = await meGet(
        new NextRequest("https://paysight.onrender.com/api/auth/me")
      );
      assert.equal(meRes.status, 401);

      const outRes = await logoutPost(
        new NextRequest("https://paysight.onrender.com/api/auth/logout", {
          method: "POST",
        })
      );
      assert.equal(outRes.status, 200);
      const outJson = await outRes.json();
      assert.equal(outJson.success, true);
    } finally {
      if (prevUrl === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      else process.env.NEXT_PUBLIC_SUPABASE_URL = prevUrl;
      if (prevKey === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
      else process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = prevKey;
    }
  });
});
