import mongoose from "mongoose";

const bloodDonorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  age: Number,
  gender: String,
  address: String,
  lastDonationDate: Date,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("BloodDonor", bloodDonorSchema);
