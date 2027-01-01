import mongoose from "mongoose";
import { randomUUID } from "crypto";

// What a day was made of besides its reading, Journey, wish or Spill, which
// have collections of their own (2027-01-01, for Your Arc's days): the
// message someone opened, what they did with their state (turn 6), and a
// practice they finished. Only that it happened: never what was drawn or
// chosen in an act, and never the words written during a practice, which
// stay on the phone.
const dayMomentSchema = new mongoose.Schema({
  id: { type: String, default: () => randomUUID(), unique: true },
  userId: { type: String, required: true },
  kind: { type: String, enum: ["message", "act", "practice"], required: true },
  at: { type: String, required: true },
  // The person's own calendar day (YYYY-MM-DD where they were), which `at`
  // alone can't tell.
  day: { type: String, required: true },
  messageId: { type: Number },
  // act: whose act it was.
  state: { type: String },
  // practice: which one, where it began, and where they placed themselves.
  door: { type: String },
  fromState: { type: String },
  toState: { type: String },
});

// A retry never makes a second copy.
dayMomentSchema.index({ userId: 1, kind: 1, at: 1 }, { unique: true });
dayMomentSchema.index({ userId: 1, day: 1 });

export default mongoose.model("DayMoment", dayMomentSchema);
