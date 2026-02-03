import express from "express";
import {login,registerAdmin,registerPatient,} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/login", login);
router.post("/register-admin", registerAdmin);
router.post("/register-patient", registerPatient);

export default router;
