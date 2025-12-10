import mongoose from "mongoose";

const guideSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  game: { type: String, required: true },
  image: { type: String },
  url: { type: String },
  author: { type: String, default: "Admin" }, // si no hay auth, se pone Admin
}, { timestamps: true });

const Guide = mongoose.model("Guide", guideSchema);
export default Guide;
