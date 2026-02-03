import express from "express";
import { getPatientProfile } from "../controllers/patient.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/profile", protect, getPatientProfile);

export default router;
