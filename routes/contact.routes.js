import express from "express";
import { submitContactForm, getAllMessages, deleteMessage } from "../controllers/contact.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/role.middleware.js";

const router = express.Router();

// Public
router.post("/", submitContactForm);

// Admin Only
router.get("/", protect, adminOnly, getAllMessages);
router.delete("/:id", protect, adminOnly, deleteMessage);

export default router;
