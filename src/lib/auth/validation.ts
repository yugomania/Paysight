export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return "Password is required.";
  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return "Password must include at least one letter and one number.";
  }
  return null;
}

export function validateName(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return "Full name is required.";
  if (trimmed.length < 2) return "Name must be at least 2 characters.";
  if (trimmed.length > 100) return "Name must be 100 characters or fewer.";
  return null;
}

export function validatePasswordMatch(
  password: string,
  confirmPassword: string
): string | null {
  if (password !== confirmPassword) return "Passwords do not match.";
  return null;
}

export function validateSignUpForm(
  email: string,
  password: string,
  confirmPassword: string,
  name?: string
): string | null {
  if (name !== undefined) {
    const nameError = validateName(name);
    if (nameError) return nameError;
  }
  return (
    validateEmail(email) ??
    validatePassword(password) ??
    validatePasswordMatch(password, confirmPassword)
  );
}

export function validateSignInForm(
  email: string,
  password: string
): string | null {
  const emailError = validateEmail(email);
  if (emailError) return emailError;
  if (!password) return "Password is required.";
  return null;
}

/**
 * Ensures post-login redirect targets are same-origin relative paths only.
 */
export function sanitizeNextParam(raw: string | null | undefined): string {
  if (!raw) return "/dashboard";
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  return "/dashboard";
}

/**
 * Resolves frontend API paths with optional NEXT_PUBLIC_API_BASE_URL override
 * while defaulting to same-origin relative paths (never hardcoded localhost).
 */
export function buildApiUrl(path: string): string {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL?.trim().replace(/\/+$/, "");
  if (!base) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
