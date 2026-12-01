
import express from "express";

import {
    getPreferences,
    updatePreferences
} from "../controllers/preferencesController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

// Get preferences
router.get("/", getPreferences);

// Update preferences
router.put("/", updatePreferences);

export default router;
