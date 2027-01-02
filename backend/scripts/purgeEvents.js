// Deletes anonymous usage events from before a given day. Only the events
// collection: accounts, readings and everything people wrote are untouched.
// Newer events delete themselves after a year (models/Event.js).
//
// Shows the count and stops, unless --confirm is given.
//
// Usage (from backend/, on the server, the only place Atlas lets in):
//   node scripts/purgeEvents.js 2027-01-02
//   node scripts/purgeEvents.js 2027-01-02 --confirm
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../db.js";
import Event from "../models/Event.js";

const [, , day, flag] = process.argv;
const cutoff = /^\d{4}-\d{2}-\d{2}$/.test(day ?? "") ? new Date(`${day}T00:00:00.000Z`) : null;
if (!cutoff || Number.isNaN(cutoff.getTime()) || (flag && flag !== "--confirm")) {
  console.error("usage: node scripts/purgeEvents.js <YYYY-MM-DD> [--confirm]");
  process.exit(1);
}

await connectDB();
// occurredAt is always a full ISO string (validOccurredAt), so text order is
// time order.
const older = { occurredAt: mongoose.trusted({ $lt: cutoff.toISOString() }) };
console.log(`${await Event.countDocuments(older)} of ${await Event.countDocuments()} events are from before ${day}.`);
if (flag === "--confirm") {
  const { deletedCount } = await Event.deleteMany(older);
  console.log(`Deleted ${deletedCount}.`);
} else {
  console.log("Nothing deleted. Add --confirm to delete them.");
}
await mongoose.disconnect();
