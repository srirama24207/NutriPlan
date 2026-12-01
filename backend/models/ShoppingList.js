
import mongoose from "mongoose";

const shoppingItemSchema = new mongoose.Schema(
    {
        ingredientName: {
            type: String,
            required: true,
            trim: true
        },

        quantity: {
            type: Number,
            default: 1,
            min: 0
        },

        unit: {
            type: String,
            default: ""
        },

        purchased: {
            type: Boolean,
            default: false
        },

        recipeId: {
            type: Number,
            default: null
        },

        recipeTitle: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

const shoppingListSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        items: {
            type: [shoppingItemSchema],
            default: []
        }
    },
    { timestamps: true }
);

const ShoppingList = mongoose.model(
    "ShoppingList",
    shoppingListSchema
);

export default ShoppingList;
