
import ShoppingList from "../models/ShoppingList.js";
import axios from "axios";
// Add an ingredient to the shopping list
export const addShoppingItem = async (req, res) => {
    try {
        const { ingredientName, quantity, unit, recipeId, recipeTitle } = req.body;

        if (!ingredientName || !ingredientName.trim()) {
            return res.status(400).json({
                message: "Ingredient name is required"
            });
        }

        const itemQuantity = quantity === undefined ? 1 : Number(quantity);

        if (!Number.isFinite(itemQuantity) || itemQuantity < 0) {
            return res.status(400).json({
                message: "Invalid ingredient quantity"
            });
        }

        const shoppingList = await ShoppingList.findOneAndUpdate(
            { user: req.userId },
            {
                $push: {
                    items: {
                        ingredientName: ingredientName.trim(),
                        quantity: itemQuantity,
                        unit: unit || "",
                        recipeId: recipeId || null,
                        recipeTitle: recipeTitle || ""
                    }
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        res.status(201).json({
            message: "Ingredient added successfully",
            shoppingList
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add ingredient"
        });
    }
};


// Get the user's shopping list
export const getShoppingList = async (req, res) => {
    try {
        const shoppingList = await ShoppingList.findOne({
            user: req.userId
        });

        res.status(200).json({
            message: "Shopping list fetched successfully",
            items: shoppingList ? shoppingList.items : []
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch shopping list"
        });
    }
};


// Update a shopping-list item
export const updateShoppingItem = async (req, res) => {
    try {
        const { itemId } = req.params;
        const { ingredientName, quantity, unit, purchased } = req.body;

        const shoppingList = await ShoppingList.findOne({
            user: req.userId
        });

        if (!shoppingList) {
            return res.status(404).json({
                message: "Shopping list not found"
            });
        }

        const item = shoppingList.items.id(itemId);

        if (!item) {
            return res.status(404).json({
                message: "Shopping item not found"
            });
        }

        if (ingredientName !== undefined) {
            if (typeof ingredientName !== "string" || !ingredientName.trim()) {
                return res.status(400).json({
                    message: "Invalid ingredient name"
                });
            }
            item.ingredientName = ingredientName.trim();
        }

        if (quantity !== undefined) {
            const itemQuantity = Number(quantity);

            if (!Number.isFinite(itemQuantity) || itemQuantity < 0) {
                return res.status(400).json({
                    message: "Invalid quantity"
                });
            }
            item.quantity = itemQuantity;
        }

        if (unit !== undefined) {
            item.unit = unit;
        }

        if (purchased !== undefined) {
            if (typeof purchased !== "boolean") {
                return res.status(400).json({
                    message: "Purchased must be true or false"
                });
            }
            item.purchased = purchased;
        }

        await shoppingList.save();

        res.status(200).json({
            message: "Shopping item updated successfully",
            item
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to update shopping item"
        });
    }
};


// Delete an ingredient from the shopping list
export const deleteShoppingItem = async (req, res) => {
    try {
        const { itemId } = req.params;

        const shoppingList = await ShoppingList.findOne({
            user: req.userId
        });

        if (!shoppingList) {
            return res.status(404).json({
                message: "Shopping list not found"
            });
        }

        const item = shoppingList.items.id(itemId);

        if (!item) {
            return res.status(404).json({
                message: "Shopping item not found"
            });
        }

        item.deleteOne();
        await shoppingList.save();

        res.status(200).json({
            message: "Shopping item deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete shopping item"
        });
    }
};



// Generate shopping list from a Spoonacular recipe
export const generateShoppingListFromRecipe = async (req, res) => {
    try {
        const { recipeId, servings } = req.body;

        if (!/^\d+$/.test(String(recipeId || "")) || Number(recipeId) <= 0) {
            return res.status(400).json({
                message: "Valid recipe ID is required"
            });
        }

        // Fetch recipe information from Spoonacular
        const response = await axios.get(
            `https://api.spoonacular.com/recipes/${recipeId}/information`,
            {
                params: {
                    apiKey: process.env.SPOONACULAR_API_KEY,
                    includeNutrition: false
                }
            }
        );

        const recipe = response.data;

        if (!recipe.extendedIngredients?.length) {
            return res.status(404).json({
                message: "No ingredients found for this recipe"
            });
        }

        const originalServings = Number(recipe.servings) || 1;
        const requestedServings =
            servings === undefined ? originalServings : Number(servings);

        if (
            !Number.isFinite(requestedServings) ||
            requestedServings <= 0
        ) {
            return res.status(400).json({
                message: "Servings must be greater than zero"
            });
        }

        // Calculate ingredient quantities for requested servings
        const multiplier = requestedServings / originalServings;

        const ingredients = recipe.extendedIngredients.map(item => ({
            ingredientName: item.name,
            quantity: Number(
                (Number(item.amount || 0) * multiplier).toFixed(2)
            ),
            unit: item.unit || "",
            recipeId: recipe.id,
            recipeTitle: recipe.title
        }));

        // Find the user's shopping list or create one
        const shoppingList = await ShoppingList.findOneAndUpdate(
            { user: req.userId },
            {
                $push: {
                    items: { $each: ingredients }
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        res.status(201).json({
            message: "Recipe ingredients added to shopping list",
            recipe: recipe.title,
            servings: requestedServings,
            ingredientsAdded: ingredients.length,
            shoppingList
        });

    } catch (error) {
        console.error(
            "Shopping list generation error:",
            error.response?.data || error.message
        );

        res.status(error.response?.status || 500).json({
            message: "Unable to generate shopping list from recipe"
        });
    }
};
