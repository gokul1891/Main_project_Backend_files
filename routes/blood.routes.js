import express from "express";
import { createBloodDonor, getBloodDonors, deleteBloodDonor } from "../controllers/admin.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/role.middleware.js";

const router = express.Router();

// Public route to register
router.post("/register", createBloodDonor);

// Admin routes
router.get("/", getBloodDonors);
router.delete("/:id", protect, adminOnly, deleteBloodDonor);

export default router;
