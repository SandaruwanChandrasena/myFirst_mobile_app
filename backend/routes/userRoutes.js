import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { getProfile } from "../controllers/userController.js";

const router = express.Router();

// GET /api/users/profile (protected)
router.get("/profile", authMiddleware, getProfile);

export default router;
