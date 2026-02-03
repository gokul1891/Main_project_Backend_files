import User from "../models/User.js";
import jwt from "jsonwebtoken";

const generateToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });

/*  ADMIN REGISTER */
export const registerAdmin = async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Admin already exists" });

  const admin = await User.create({
    name,
    email,
    password,
    role: "admin",
  });

  res.status(201).json({ message: "Admin registered" });
};

/*  PATIENT REGISTER  */
export const registerPatient = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Password hashing is handled by User model pre-save hook
    await User.create({
      name,
      email,
      password,
      role: "patient",
    });

    res.status(201).json({
      message: "Patient registered successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/* LOGIN (ALL ROLES) */
export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await user.matchPassword(password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  res.json({
    token: generateToken(user._id, user.role),
    role: user.role,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
};
