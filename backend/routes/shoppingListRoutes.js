
import express from "express";

import {
    addShoppingItem,
    getShoppingList,
    updateShoppingItem,
    deleteShoppingItem,
    generateShoppingListFromRecipe
} from "../controllers/shoppingListController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Require login for shopping-list operations
router.use(authMiddleware);

// Add an ingredient
router.post("/", addShoppingItem);

// Get the shopping list
router.get("/", getShoppingList);


// Generate shopping list from a recipe
router.post("/from-recipe", generateShoppingListFromRecipe);

// Update an ingredient
router.put("/:itemId", updateShoppingItem);

// Delete an ingredient
router.delete("/:itemId", deleteShoppingItem);


export default router;
