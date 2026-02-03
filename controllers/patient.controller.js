import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

export const bookAppointment = async (req, res) => {
  const appointment = await Appointment.create({
    ...req.body,
    patient: req.user._id,
  });
  res.status(201).json(appointment);
};

export const myAppointments = async (req, res) => {
  const appointments = await Appointment.find({ patient: req.user._id }).populate({
    path: "doctor",
    populate: { path: "user", select: "name" }
  });
  res.json(appointments);
};

export const getPatientProfile = async (req, res) => {
  try {
    const patient = await User.findById(req.user._id)
      .select("-password")
      .populate({
        path: "assignedDoctor",
        populate: { path: "user", select: "name" }
      });
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
