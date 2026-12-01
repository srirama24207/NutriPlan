
import express from "express";

import {
    addFavourite,
    getFavourites,
    removeFavourite
} from "../controllers/favouriteController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// All favourite routes require login
router.use(authMiddleware);

router.post("/", addFavourite);
router.get("/", getFavourites);
router.delete("/:recipeId", removeFavourite);

export default router;
