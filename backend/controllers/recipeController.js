
import axios from "axios";
import User from "../models/User.js";
import demoRecipes from "../data/demoRecipes.js";

// Search local demo recipes when Spoonacular is unavailable.
const searchDemoRecipes = (query, number = 10) => {
    const terms = query.toLowerCase().trim().split(/\s+/);

    return demoRecipes
        .map(recipe => {
            const searchableText = [
                recipe.title,
                recipe.summary,
                ...(recipe.extendedIngredients || []).map(
                    ingredient =>
                        `${ingredient.name || ""} ${ingredient.original || ""}`
                )
            ].join(" ").toLowerCase();

            const score = terms.reduce(
                (total, term) =>
                    total + (searchableText.includes(term) ? 1 : 0),
                0
            );

            return { recipe, score };
        })
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, number)
        .map(item => item.recipe);
};

const isQuotaError = error =>
    error.response?.status === 402 ||
    Number(error.response?.data?.code) === 402;


// SEARCH RECIPES
export const searchRecipes = async (req, res) => {
    try {
        const { query, number = 10 } = req.query;

        if (!query || !query.trim()) {
            return res.status(400).json({
                message: "Please provide a recipe search query"
            });
        }

        const resultLimit = Math.min(
            Math.max(Number(number) || 10, 1),
            10
        );

        const response = await axios.get(
            "https://api.spoonacular.com/recipes/complexSearch",
            {
                params: {
                    apiKey: process.env.SPOONACULAR_API_KEY,
                    query,
                    number: resultLimit,
                    addRecipeInformation: true,
                    addRecipeNutrition: true
                }
            }
        );

        res.status(200).json({
            message: "Recipes fetched successfully",
            source: "spoonacular",
            isFallback: false,
            totalResults: response.data.totalResults,
            recipes: response.data.results
        });

    } catch (error) {
        console.error(
            "Recipe Search Error:",
            error.response?.data || error.message
        );

        if (isQuotaError(error)) {
            const recipes = searchDemoRecipes(
                req.query.query,
                Math.min(Math.max(Number(req.query.number) || 10, 1), 10)
            );

            return res.status(200).json({
                message: "Spoonacular daily limit reached. Showing local demo recipes.",
                source: "demo",
                isFallback: true,
                totalResults: recipes.length,
                recipes
            });
        }

        res.status(error.response?.status || 500).json({
            message: "Failed to fetch recipes",
            error: error.response?.data || error.message
        });
    }
};


// GET RECIPE DETAILS
export const getRecipeDetails = async (req, res) => {
    try {
        const { id } = req.params;

        // Handle locally stored demo recipes.
        if (id.startsWith("demo-")) {
            const recipe = demoRecipes.find(
                item => item.id === id
            );

            if (!recipe) {
                return res.status(404).json({
                    message: "Demo recipe not found"
                });
            }

            return res.status(200).json({
                message: "Demo recipe details fetched successfully",
                source: "demo",
                recipe
            });
        }

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                message: "Invalid recipe ID"
            });
        }

        const response = await axios.get(
            `https://api.spoonacular.com/recipes/${id}/information`,
            {
                params: {
                    apiKey: process.env.SPOONACULAR_API_KEY,
                    includeNutrition: true
                }
            }
        );

        res.status(200).json({
            message: "Recipe details fetched successfully",
            source: "spoonacular",
            recipe: response.data
        });

    } catch (error) {
        console.error(
            "Recipe details error:",
            error.response?.data || error.message
        );

        res.status(error.response?.status || 500).json({
            message: "Unable to fetch recipe details"
        });
    }
};


// GET PERSONALIZED RECOMMENDATIONS
export const getRecommendedRecipes = async (req, res) => {
    try {
        const user = await User.findById(req.userId)
            .select("dietaryPreference allergies");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const {
            ingredients = "",
            cuisine = "",
            type = "",
            number = 10
        } = req.query;

        if (
            typeof ingredients !== "string" ||
            typeof cuisine !== "string" ||
            typeof type !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid search filters"
            });
        }

        const resultLimit = Number(number);

        if (
            !Number.isInteger(resultLimit) ||
            resultLimit < 1 ||
            resultLimit > 10
        ) {
            return res.status(400).json({
                message: "Number must be between 1 and 10"
            });
        }

        const dietMap = {
            vegetarian: "vegetarian",
            vegan: "vegan"
        };

        const diet = dietMap[user.dietaryPreference];

        const supportedIntolerances = [
            "dairy", "egg", "gluten", "grain",
            "peanut", "seafood", "sesame", "shellfish",
            "soy", "sulfite", "tree nut", "wheat"
        ];

        const intolerances = user.allergies
            .map(item => item.trim().toLowerCase())
            .filter(item => supportedIntolerances.includes(item));

        const params = {
            apiKey: process.env.SPOONACULAR_API_KEY,
            number: resultLimit,
            addRecipeInformation: true,
            addRecipeNutrition: true
        };

        if (diet) params.diet = diet;

        if (intolerances.length) {
            params.intolerances = intolerances.join(",");
        }

        if (ingredients.trim()) {
            params.includeIngredients = ingredients.trim();
        }

        if (cuisine.trim()) params.cuisine = cuisine.trim();
        if (type.trim()) params.type = type.trim();

        const response = await axios.get(
            "https://api.spoonacular.com/recipes/complexSearch",
            { params }
        );

        res.status(200).json({
            message: "Recommended recipes fetched successfully",
            source: "spoonacular",
            isFallback: false,
            preferences: {
                dietaryPreference: user.dietaryPreference,
                allergies: user.allergies
            },
            recipes: response.data.results,
            totalResults: response.data.totalResults
        });

    } catch (error) {
        console.error(
            "Recipe recommendation error:",
            error.response?.data || error.message
        );

        res.status(error.response?.status || 500).json({
            message: "Unable to fetch recommended recipes"
        });
    }
};
