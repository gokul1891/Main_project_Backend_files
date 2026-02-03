import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";

export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate("user", "name email role image phone");
    const counts = await Appointment.aggregate([
      { $group: { _id: "$doctor", count: { $sum: 1 } } },
    ]);
    const countMap = counts.reduce((acc, c) => {
      acc[c._id?.toString()] = c.count;
      return acc;
    }, {});

    const formattedDoctors = doctors.map((doc) => ({
      _id: doc._id,
      name: doc.user ? doc.user.name : "Unknown",
      email: doc.user ? doc.user.email : "Unknown",
      phone: doc.user ? doc.user.phone || "" : "",
      department: doc.department,
      experience: doc.experience,
      specialization: doc.department,
      image: doc.user?.image || "",
      totalAppointments: countMap[doc._id.toString()] || 0,
      appointmentsCount: doc.appointmentsCount || 0,
    }));
    res.json(formattedDoctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id })
      .populate("user", "name email role");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor profile not found" });
    }

    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
