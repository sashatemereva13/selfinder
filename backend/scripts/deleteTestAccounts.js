// Deletes the named test accounts and everything kept for them, the same way
// "Delete account" in the app does. Shows what it would delete and stops,
// unless --confirm is given.
//
// Usage (from backend/, on the server):
//   node scripts/deleteTestAccounts.js
//   node scripts/deleteTestAccounts.js --confirm
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../db.js";
import User from "../models/User.js";
import { PERSONAL_DATA, deletePersonalData } from "../controllers/userController.js";

// Not "test": that one is the demo account the stores sign in with.
const TEST_ACCOUNTS = ["curltest4", "admin", "wishtest_verify_1", "aaa"];
const confirmed = process.argv[2] === "--confirm";

await connectDB();
for (const username of TEST_ACCOUNTS) {
  const user = await User.findOne({ username });
  if (!user) {
    console.log(`${username}: not found`);
    continue;
  }
  const counts = await Promise.all(Object.values(PERSONAL_DATA).map((model) => model.countDocuments({ userId: user.id })));
  const kept = counts.reduce((sum, n) => sum + n, 0);
  if (confirmed) {
    await deletePersonalData(user.id);
    await User.deleteOne({ id: user.id });
  }
  console.log(`${username}: ${confirmed ? "deleted" : "would be deleted"}, with ${kept} kept records`);
}
if (!confirmed) console.log("Nothing deleted. Add --confirm to delete them.");
await mongoose.disconnect();
