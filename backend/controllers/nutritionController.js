
import axios from "axios";

export const getRecipeNutrition = async (req, res) => {
    try {
        const { recipeId } = req.params;

        if (!/^\d+$/.test(recipeId)) {
            return res.status(400).json({
                message: "Invalid recipe ID"
            });
        }

        const response = await axios.get(
            `https://api.spoonacular.com/recipes/${recipeId}/information`,
            {
                params: {
                    apiKey: process.env.SPOONACULAR_API_KEY,
                    includeNutrition: true
                }
            }
        );

        const recipe = response.data;

        const nutrients = recipe.nutrition?.nutrients || [];

        const getNutrient = (name) => {
            const nutrient = nutrients.find(
                item => item.name.toLowerCase() === name.toLowerCase()
            );

            return nutrient
                ? {
                    amount: nutrient.amount,
                    unit: nutrient.unit
                }
                : null;
        };

        res.status(200).json({
            message: "Nutrition information fetched successfully",

            recipe: {
                id: recipe.id,
                title: recipe.title,
                image: recipe.image,
                servings: recipe.servings
            },

            nutritionPerServing: {
                calories: getNutrient("Calories"),
                protein: getNutrient("Protein"),
                carbohydrates: getNutrient("Carbohydrates"),
                fat: getNutrient("Fat"),
                sugar: getNutrient("Sugar"),
                fiber: getNutrient("Fiber")
            }
        });

    } catch (error) {
        console.error(
            "Nutrition error:",
            error.response?.data || error.message
        );

        res.status(error.response?.status || 500).json({
            message: "Unable to fetch nutrition information"
        });
    }
};
