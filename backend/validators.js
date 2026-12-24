// An email is checked with a length cap first and then a pattern that can't
// backtrack: the local part can't contain "@" and each domain label can't
// contain ".", so there is only ever one way to match. The previous pattern
// (/^[^\s@]+@[^\s@]+\.[^\s@]+$/) took seconds on a 60 KB junk string, which
// froze the whole backend from the signup form (CodeQL js/polynomial-redos,
// alerts #21 and #22).
export const EMAIL_MAX_LENGTH = 254; // the longest address SMTP allows
export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@.]+(?:\.[^\s@.]+)+$/;

export function isValidEmail(value) {
  return typeof value === "string" && value.length <= EMAIL_MAX_LENGTH && EMAIL_RE.test(value);
}
