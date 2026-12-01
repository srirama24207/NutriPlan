
import "dotenv/config";
import OpenAI from "openai";
import User from "../models/User.js";

const groq = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

export const askNutritionAssistant = async (req, res) => {
    try {
        const { message, ingredients = [] } = req.body;

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                message: "Please enter a question"
            });
        }

        if (message.length > 2000) {
            return res.status(400).json({
                message: "Question is too long"
            });
        }

        if (
            !Array.isArray(ingredients) ||
            !ingredients.every(item => typeof item === "string")
        ) {
            return res.status(400).json({
                message: "Ingredients must be an array of strings"
            });
        }

        const user = await User.findById(req.userId)
            .select("dietaryPreference allergies");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const prompt = `
User question:
${message.trim()}

Available ingredients:
${ingredients.join(", ") || "Not provided"}

Dietary preference:
${user.dietaryPreference}

Allergies:
${user.allergies.join(", ") || "None specified"}
`;

        const response = await groq.chat.completions.create({
            model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",

            messages: [
                {
                    role: "system",
                    content: `
You are NutriPlan, a helpful food and nutrition assistant.

Follow these rules:
1. Respect the user's dietary preference.
2. Avoid recommending ingredients listed as allergies.
3. Suggest recipes using available ingredients when requested.
4. Explain nutrition in simple language.
5. Encourage balanced and varied eating habits.
6. Never invent precise nutritional values.
7. Remind users to verify ingredient labels and possible
   cross-contact when allergies are relevant.
8. Do not provide medical diagnoses or prescribe diets.
9. Avoid restrictive eating and weight-loss prescriptions.
10. Use clear headings and bullet points where helpful.
                    `
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 1000
        });

        const answer = response.choices?.[0]?.message?.content;

        if (!answer) {
            return res.status(502).json({
                message: "The AI returned an empty response. Please try again."
            });
        }

        return res.status(200).json({
            message: "AI response generated successfully",
            answer
        });

    } catch (error) {
        console.error("Groq Assistant Error:", {
            status: error.status,
            code: error.code,
            message: error.message
        });

        if (error.status === 429) {
            return res.status(429).json({
                message: "AI request limit reached. Please try again shortly."
            });
        }

        if (error.status === 401) {
            return res.status(500).json({
                message: "AI authentication failed. Check the Groq API key."
            });
        }

        if (error.status === 503 || error.status === 502) {
            return res.status(503).json({
                message: "AI service is temporarily unavailable. Please try again."
            });
        }

        return res.status(500).json({
            message: "Unable to generate AI response. Please try again."
        });
    }
};
