import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  name: String,
  role: String,
  department: String,
  image: { type: String, default: "" },
  phone: String,
});

export default mongoose.model("Staff", staffSchema);
