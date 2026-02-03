import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: { type: String, select: false },
  role: { type: String, enum: ["admin", "doctor", "patient"] },
  patientType: { type: String, enum: ["IP", "OP"], default: "OP" }, // In-Patient or Out-Patient
  image: { type: String, default: "" },
  phone: String,
  address: String,
  age: Number,
  gender: String,
  bloodGroup: String,
  admissionDate: Date,
  roomNumber: String,
  assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.matchPassword = function (password) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model("User", userSchema);
