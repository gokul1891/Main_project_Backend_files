import express from "express";
import { getMyProfile, getAllDoctors } from "../controllers/doctor.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", getAllDoctors);
router.get("/me", protect, getMyProfile);

export default router;
