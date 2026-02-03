import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";

/* 
   CREATE APPOINTMENT (PATIENT) */
export const createAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, problem } = req.body;

    // 📅 Validate Date (No Past Dates)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const appointmentDate = new Date(date);
    if (appointmentDate < today) {
      return res.status(400).json({ message: "Cannot book appointments in the past" });
    }

    // 🔍 Validate doctor exists
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // ✅ Always store Doctor._id
    const appointment = await Appointment.create({
      patient: req.user._id,   // USER id (patient)
      doctor: doctor._id,      // DOCTOR id (IMPORTANT)
      date,
      time,
      problem,
    });

    res.status(201).json({
      message: "Appointment booked successfully",
      appointmentId: appointment._id,
      doctorId: doctor._id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET ALL APPOINTMENTS (ADMIN)
========================= */
export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "name email")
      .populate({
        path: "doctor",
        populate: { path: "user", select: "name email" },
      });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET PATIENT APPOINTMENTS
========================= */
export const getPatientAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user._id })
      .populate({
        path: "doctor",
        populate: { path: "user", select: "name" }, // Get doctor's name
      })
      .select("date time problem status doctor");

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET DOCTOR APPOINTMENTS
========================= */
export const getDoctorAppointments = async (req, res) => {
  try {
    // 1️⃣ Find doctor using logged-in USER id
    const doctor = await Doctor.findOne({ user: req.user._id });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor profile not found for this login",
      });
    }

    // 2️⃣ Find appointments using DOCTOR id
    const appointments = await Appointment.find({
      doctor: doctor._id,
    })
      .populate("patient", "name email")
      .select("date time problem status patient");

    res.json({
      doctorId: doctor._id,
      totalAppointments: appointments.length,
      appointments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { status } = req.body; // approved / rejected

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    // 1️⃣ Find doctor profile from logged-in user
    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor) {
      return res.status(403).json({ message: "Doctor not found" });
    }

    // 2️⃣ Find appointment
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // 3️⃣ Ensure appointment belongs to this doctor
    if (appointment.doctor.toString() !== doctor._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this appointment",
      });
    }

    // 4️⃣ Update status
    appointment.status = status;
    await appointment.save();

    res.json({
      message: `Appointment ${status} successfully`,
      appointmentId: appointment._id,
      status: appointment.status,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
