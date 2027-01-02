// Ends every sign-in, on every phone: each account's token version goes up,
// so every token issued before now is refused (middleware/auth.js). People
// sign in again with the same password; nothing they've kept is touched.
//
// Written for 2027-01-02, when sign-in tokens were found in the server logs.
//
// Usage (from backend/, on the server):
//   node scripts/signOutEveryone.js --confirm
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../db.js";
import User from "../models/User.js";

await connectDB();
if (process.argv[2] === "--confirm") {
  const { modifiedCount } = await User.updateMany({}, { $inc: { tokenVersion: 1 } });
  console.log(`Signed out ${modifiedCount} accounts.`);
} else {
  console.log(`This would sign out ${await User.countDocuments()} accounts. Add --confirm to do it.`);
}
await mongoose.disconnect();
