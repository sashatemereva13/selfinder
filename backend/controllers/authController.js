import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { randomUUID } from "node:crypto";
import { signSessionToken } from "../utils/tokens.js";
import User from "../models/User.js";
import { CONSENT_VERSION } from "../stores.js";
import { sendPasswordResetEmail } from "../email.js";
import { isValidEmail } from "../validators.js";
import { generateResetCode } from "../utils/resetCode.js";

const RESET_CODE_TTL_MS = 15 * 60 * 1000;
const RESET_REQUEST_COOLDOWN_MS = 60 * 1000;
const RESET_MAX_ATTEMPTS = 5;
// With five tries a code, this keeps guessing hopeless however many addresses
// someone guesses from, and stops anyone filling a person's inbox.
const RESET_CODES_PER_DAY = 10;

// Checked when the username doesn't exist, so the answer takes as long as a
// wrong password does and the time doesn't tell which names are real.
const NO_ONES_HASH = bcrypt.hashSync(randomUUID(), 10);

// Every credential field must be a plain string. JSON lets a client send
// `{"username": {"$ne": null}}`, and an object handed to a Mongo filter is
// read as a query operator ("any username that isn't null") rather than a
// name — NoSQL injection. db.js's sanitizeFilter is the app-wide guard;
// this is the explicit one at the door. Lengths are capped because bcrypt
// only reads the first 72 bytes and hashing megabytes is wasted CPU.
const MAX_USERNAME_LENGTH = 100;
const MAX_PASSWORD_LENGTH = 1024;

function isText(value, maxLength) {
  return typeof value === "string" && value.length > 0 && value.length <= maxLength;
}

const signToken = signSessionToken;

export async function register(req, res) {
  const { username, password, privacyPolicyAccepted, adminCode, email } = req.body;

  if (!isText(username, MAX_USERNAME_LENGTH) || !isText(password, MAX_PASSWORD_LENGTH)) {
    return res.status(400).json({ error: "username and password are required" });
  }
  if (email !== undefined && email !== null && typeof email !== "string") {
    return res.status(400).json({ error: "That doesn't look like a valid email" });
  }

  if (password.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters" });
  }

  if (!privacyPolicyAccepted) {
    return res.status(400).json({ error: "You must accept the privacy policy to create an account" });
  }

  // Normalize an empty/whitespace-only string to the same "no email"
  // state as omitting the field entirely — the User schema's unique index
  // on email is `sparse`, which only exempts documents where the field is
  // truly absent/null from the uniqueness check. A stored "" is a real,
  // indexed value, so a second account also saved with "" would collide
  // on that index (E11000 duplicate key), surfacing as "email already
  // exists" to someone who never actually entered one. Trimming and
  // treating "" the same as not-provided closes that regardless of what
  // the client sends.
  const normalizedEmail = email && email.trim() ? email.trim() : null;

  if (normalizedEmail && !isValidEmail(normalizedEmail)) {
    return res.status(400).json({ error: "That doesn't look like a valid email" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const now = new Date().toISOString();
  const isAdmin = Boolean(process.env.ADMIN_SIGNUP_CODE) && typeof adminCode === "string" &&
    adminCode === process.env.ADMIN_SIGNUP_CODE;

  try {
    const user = await User.create({
      username,
      passwordHash,
      role: isAdmin ? "admin" : "user",
      createdAt: now,
      email: normalizedEmail ? normalizedEmail.toLowerCase() : null,
      privacyPolicy: {
        accepted: true,
        version: CONSENT_VERSION,
        timestamp: now,
      },
      consent: {
        psychologicalData: {
          given: false,
          version: null,
          timestamp: null,
          log: [],
        },
      },
    });

    res.status(201).json({ token: signToken(user), username: user.username, role: user.role });
  } catch (err) {
    if (err.code === 11000) {
      // keyValue (the actual field/value that collided) is the reliable
      // signal here — keyPattern's key order isn't guaranteed to put the
      // colliding field first, so reading Object.keys(keyPattern)[0] can
      // report the wrong field name (e.g. "Email already in use" for a
      // username collision) even though err.code correctly identified a
      // real duplicate-key error.
      const field = Object.keys(err.keyValue ?? {})[0];
      return res.status(409).json({
        error: field === "email" ? "Email already in use" : "Username already taken",
      });
    }
    throw err;
  }
}

export async function login(req, res) {
  const { username, password } = req.body;

  if (!isText(username, MAX_USERNAME_LENGTH) || !isText(password, MAX_PASSWORD_LENGTH)) {
    return res.status(400).json({ error: "username and password are required" });
  }

  const user = await User.findOne({ username });
  const valid = await bcrypt.compare(password, user?.passwordHash ?? NO_ONES_HASH);
  if (!user || !valid) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  res.json({ token: signToken(user), username: user.username, role: user.role });
}

// Requires the current password — for a logged-in user updating their password.
// A fresh 30-day token for a session that's still valid (2026-10-21) — the
// app asks for one when it opens and its token is more than a day old, so
// anyone who opens it at least once a month stays signed in. An account
// that no longer exists gets a 401, the same as an expired token.
export async function refresh(req, res) {
  const user = await User.findOne({ id: req.user.id });
  if (!user) return res.status(401).json({ error: "Token invalid or expired" });
  res.json({ token: signToken(user), username: user.username, role: user.role });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;

  if (!isText(currentPassword, MAX_PASSWORD_LENGTH) || !isText(newPassword, MAX_PASSWORD_LENGTH)) {
    return res.status(400).json({ error: "currentPassword and newPassword are required" });
  }
  if (newPassword.length < 8) {
    return res.status(400).json({ error: "New password must be at least 8 characters" });
  }

  const user = await User.findOne({ id: req.user.id });
  if (!user) return res.status(404).json({ error: "User not found" });

  const valid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!valid) {
    // 403, not 401: the session itself is fine — a 401 would make the app
    // treat this as an expired sign-in.
    return res.status(403).json({ error: "Current password is incorrect" });
  }

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  // Signs out every other device still holding a token from before the
  // change — the point of changing a password someone else may know. This
  // device gets a fresh token back so it stays signed in.
  user.tokenVersion = (user.tokenVersion ?? 0) + 1;
  await user.save();

  res.json({ success: true, token: signToken(user), username: user.username, role: user.role });
}

// Always responds the same way regardless of whether the username/email
// exists, to avoid leaking account existence. Silently no-ops if the
// account has no email on file — there's nowhere to send the code.
export async function requestPasswordReset(req, res) {
  const { username } = req.body;
  if (!isText(username, MAX_USERNAME_LENGTH)) {
    return res.status(400).json({ error: "username is required" });
  }

  const genericResponse = { success: true };

  const user = await User.findOne({ username });
  // Answered before the work, so its time doesn't tell either.
  res.json(genericResponse);
  if (!user?.email) return;

  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  const sentToday = user.passwordReset?.day === today ? user.passwordReset.sentToday : 0;
  const requestedAt = user.passwordReset?.requestedAt ? new Date(user.passwordReset.requestedAt).getTime() : 0;
  if (now - requestedAt < RESET_REQUEST_COOLDOWN_MS || sentToday >= RESET_CODES_PER_DAY) return;

  try {
    const code = generateResetCode();
    user.passwordReset = {
      codeHash: await bcrypt.hash(code, 10),
      expiresAt: new Date(now + RESET_CODE_TTL_MS).toISOString(),
      attempts: 0,
      requestedAt: new Date(now).toISOString(),
      day: today,
      sentToday: sentToday + 1,
    };
    await user.save();
    await sendPasswordResetEmail(user.email, code);
  } catch (err) {
    req.log.error({ err }, "Failed to send password reset email");
  }
}

export async function resetPassword(req, res) {
  const { username, code, newPassword } = req.body;
  if (!isText(username, MAX_USERNAME_LENGTH) || !code || !isText(newPassword, MAX_PASSWORD_LENGTH)) {
    return res.status(400).json({ error: "username, code, and newPassword are required" });
  }
  if (typeof code !== "string" || !/^\d{6}$/.test(code)) {
    return res.status(400).json({ error: "Invalid or expired code" });
  }
  if (newPassword.length < 8) {
    return res.status(400).json({ error: "New password must be at least 8 characters" });
  }

  const user = await User.findOne({ username });
  const reset = user?.passwordReset;

  if (!user || !reset?.codeHash || !reset.expiresAt || new Date(reset.expiresAt).getTime() < Date.now()) {
    return res.status(400).json({ error: "Invalid or expired code" });
  }
  if (reset.attempts >= RESET_MAX_ATTEMPTS) {
    return res.status(400).json({ error: "Too many attempts — request a new code" });
  }

  // The try is taken before the code is checked, in one step in the database:
  // counted afterwards, two hundred guesses sent at once were all checked
  // against the same "no tries yet" (2027-01-02).
  const taken = await User.updateOne(
    {
      id: user.id,
      "passwordReset.codeHash": reset.codeHash,
      "passwordReset.attempts": mongoose.trusted({ $lt: RESET_MAX_ATTEMPTS }),
    },
    { $inc: { "passwordReset.attempts": 1 } },
  );
  if (taken.modifiedCount !== 1) {
    return res.status(400).json({ error: "Too many attempts — request a new code" });
  }

  const valid = await bcrypt.compare(code, reset.codeHash);
  if (!valid) {
    return res.status(400).json({ error: "Invalid or expired code" });
  }

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.passwordReset = {
    codeHash: null, expiresAt: null, attempts: 0, requestedAt: null,
    day: reset.day, sentToday: reset.sentToday,
  };
  // A reset usually means the password may be known to someone else —
  // every existing sign-in ends.
  user.tokenVersion = (user.tokenVersion ?? 0) + 1;
  await user.save();

  res.json({ success: true });
}
