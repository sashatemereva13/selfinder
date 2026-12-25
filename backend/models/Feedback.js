import mongoose from "mongoose";
import { randomUUID } from "crypto";

const feedbackSchema = new mongoose.Schema({
  id: { type: String, default: () => randomUUID(), unique: true },
  userId: { type: String, default: null },
  conversationId: { type: String, default: null },
  kind: { type: String, enum: ["conversation", "decision"], default: "conversation" },
  philosopherId: { type: String, required() { return this.kind !== "decision"; } },
  rating: { type: Number, required() { return this.kind !== "decision"; } },
  note: { type: String, default: null },
  submittedAt: { type: String, required: true },
});

export default mongoose.model("Feedback", feedbackSchema);
