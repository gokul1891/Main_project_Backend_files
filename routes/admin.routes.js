import express from "express";
import {  createDoctor,  createPatient,getAdminStats, getAllPatients, updateDoctor,   deleteDoctor,  updatePatient,deletePatient} from "../controllers/admin.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/role.middleware.js";

const router = express.Router();

// ✅ ADMIN DASHBOARD STATS
router.get("/stats", protect, adminOnly, getAdminStats);

// ✅ MANAGE PATIENTS
router.get("/patients", protect, adminOnly, getAllPatients);
router.post("/create-patient", protect, adminOnly, createPatient);
router.put("/patient/:id", protect, adminOnly, updatePatient);
router.delete("/patient/:id", protect, adminOnly, deletePatient);

// ✅ MANAGE DOCTORS
router.post("/create-doctor", protect, adminOnly, createDoctor);
router.put("/doctor/:id", protect, adminOnly, updateDoctor);
router.delete("/doctor/:id", protect, adminOnly, deleteDoctor);

export default router;
