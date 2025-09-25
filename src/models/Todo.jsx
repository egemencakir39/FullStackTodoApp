import mongoose from "mongoose";
const TodoSchema = new mongoose.Schema(
  {
    content: { type: String, required: true },
    completed: { type: Boolean, default: false },
    userId: { type: String, required: true },
  },
  { timestamps: true }
);
export default mongoose.models.Todo || mongoose.model("Todo", TodoSchema);