import express from "express";
import { askQuestion } from "../controllers/aiController.js";

const router = express.Router();

// Ask AI a question
router.post("/ask", askQuestion);

export default router;