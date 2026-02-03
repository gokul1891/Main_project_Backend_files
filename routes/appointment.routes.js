import express from "express";
import {createAppointment,getAppointments,getDoctorAppointments,getPatientAppointments,updateAppointmentStatus,} from "../controllers/appointment.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Patient creates appointment
router.post("/", protect, createAppointment);

// Patient views their own appointments
router.get("/my-appointments", protect, getPatientAppointments);

// Admin views all appointments
router.get("/", protect, getAppointments);

// Doctor views own appointments
router.get("/doctor", protect, getDoctorAppointments);

// Doctor approves or rejects appointment
router.put(
  "/:appointmentId/status",
  protect,
  updateAppointmentStatus
);

export default router; 
