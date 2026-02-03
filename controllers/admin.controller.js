import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import Staff from "../models/Staff.js";
import Appointment from "../models/Appointment.js";
import BloodDonor from "../models/BloodDonor.js";

export const createDoctor = async (req, res) => {
  try {
    const { name, email, password, department, experience, image, appointmentsCount, phone } = req.body;

    if (!password) {
      return res.status(400).json({
        message: "Password is required for doctor login",
      });
    }

    // check user already exists
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Doctor already exists" });
    }

    // 🔐 create login account
    const user = await User.create({
      name,
      email,
      password,     // hashed automatically
      role: "doctor",
      image: image || "",
      phone: phone || "",
    });

    // 🩺 create doctor profile
    const doctor = await Doctor.create({
      user: user._id,
      department,
      experience,
      appointmentsCount: appointmentsCount || 0,
    });

    res.status(201).json({
      message: "Doctor created successfully",
      doctorId: doctor._id,
      loginEmail: email,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPatient = async (req, res) => {
  try {
    const { name, email, password, patientType, phone, address, age, gender, bloodGroup, admissionDate, roomNumber, assignedDoctor } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: "patient",
      patientType: patientType || "OP",
      phone: phone || "",
      address: address || "",
      age: age || null,
      gender: gender || "",
      bloodGroup: bloodGroup || "",
      admissionDate: admissionDate || null,
      roomNumber: roomNumber || "",
      assignedDoctor: (assignedDoctor && assignedDoctor !== "") ? assignedDoctor : null,
    });

    res.status(201).json({
      message: "Patient created successfully",
      patient: user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createStaff = async (req, res) => {
  try {
    const { name, email, phone, role, department, image } = req.body;
    const staff = await Staff.create({ name, email, phone, role, department, image: image || "" });
    res.status(201).json(staff);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminStats = async (req, res) => {
  const patients = await User.countDocuments({ role: "patient" });
  const doctors = await Doctor.countDocuments();
  const staff = await Staff.countDocuments();
  const appointments = await Appointment.countDocuments();

  res.json({
    patients,
    doctors,
    staff,
    appointments,
  });
};

export const getAllPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: "patient" })
      .select("-password")
      .populate({
        path: "assignedDoctor",
        populate: { path: "user", select: "name" }
      });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, patientType, image, phone, address, age, gender, bloodGroup, admissionDate, roomNumber, assignedDoctor } = req.body;

    const user = await User.findById(id);
    if (!user || user.role !== "patient") {
      return res.status(404).json({ message: "Patient not found" });
    }

    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = password; // Hashed by pre-save
    if (patientType) user.patientType = patientType;
    if (image) user.image = image;
    if (phone) user.phone = phone;
    if (address) user.address = address;
    if (age) user.age = age;
    if (gender) user.gender = gender;
    if (bloodGroup) user.bloodGroup = bloodGroup;
    if (admissionDate) user.admissionDate = admissionDate;
    if (roomNumber) user.roomNumber = roomNumber;
    if (assignedDoctor !== undefined) {
      user.assignedDoctor = (assignedDoctor && assignedDoctor !== "") ? assignedDoctor : null;
    }

    await user.save();
    res.json({ message: "Patient updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user || user.role !== "patient") {
      return res.status(404).json({ message: "Patient not found" });
    }

    await User.findByIdAndDelete(id);
    // Optionally delete appointments associated with this patient
    await Appointment.deleteMany({ patient: id });

    res.json({ message: "Patient deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, department, experience, image, appointmentsCount, phone } = req.body;

    const doctor = await Doctor.findById(id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // Update User info
    if (name || email || password || image || phone) {
      const user = await User.findById(doctor.user);
      if (user) {
        if (name) user.name = name;
        if (email) user.email = email;
        if (password) user.password = password; // User model pre-save hook handles hashing
        if (image) user.image = image;
        if (phone) user.phone = phone;
        await user.save();
      }
    }

    // Update Doctor info
    if (department) doctor.department = department;
    if (experience) doctor.experience = experience;
    if (typeof appointmentsCount === "number") doctor.appointmentsCount = appointmentsCount;
    await doctor.save();

    res.json({ message: "Doctor updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await Doctor.findById(id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // Delete User account
    await User.findByIdAndDelete(doctor.user);
    // Delete Doctor profile
    await Doctor.findByIdAndDelete(id);

    res.json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Blood Donor Controllers
export const createBloodDonor = async (req, res) => {
  try {
    const donor = await BloodDonor.create(req.body);
    res.status(201).json({ message: "Blood donor registered successfully", donor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBloodDonors = async (req, res) => {
  try {
    const donors = await BloodDonor.find().sort({ createdAt: -1 });
    res.json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBloodDonor = async (req, res) => {
  try {
    const { id } = req.params;
    await BloodDonor.findByIdAndDelete(id);
    res.json({ message: "Blood donor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
