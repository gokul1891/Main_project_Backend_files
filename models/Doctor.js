import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  department: String,
  experience: Number,
  appointmentsCount: { type: Number, default: 0 },
  
});

export default mongoose.model("Doctor", doctorSchema);
