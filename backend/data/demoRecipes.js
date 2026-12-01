
const demoRecipes = [
    {
        id: "demo-1",
        title: "Vegetable Fried Rice",
        image: "",
        summary: "A simple rice dish prepared with vegetables and mild spices.",
        readyInMinutes: 25,
        servings: 2,
        vegetarian: true,
        vegan: true,
        glutenFree: false,
        dairyFree: true,
        extendedIngredients: [
            { id: 1, original: "2 cups cooked rice", name: "rice" },
            { id: 2, original: "1 carrot, chopped", name: "carrot" },
            { id: 3, original: "1/2 cup green peas", name: "green peas" },
            { id: 4, original: "1 onion, chopped", name: "onion" },
            { id: 5, original: "1 tablespoon cooking oil", name: "oil" }
        ],
        analyzedInstructions: [{
            steps: [
                { step: "Heat oil in a pan." },
                { step: "Add chopped onion, carrot and peas. Cook until tender." },
                { step: "Add cooked rice and mix well." },
                { step: "Season with salt and suitable spices, then serve." }
            ]
        }],
        nutrition: { nutrients: [] }
    },
    {
        id: "demo-2",
        title: "Tomato Rice",
        image: "",
        summary: "A flavourful rice preparation made with tomatoes and spices.",
        readyInMinutes: 30,
        servings: 2,
        vegetarian: true,
        vegan: true,
        glutenFree: true,
        dairyFree: true,
        extendedIngredients: [
            { id: 1, original: "2 cups cooked rice", name: "rice" },
            { id: 2, original: "2 tomatoes, chopped", name: "tomatoes" },
            { id: 3, original: "1 onion, chopped", name: "onion" },
            { id: 4, original: "1 teaspoon cooking oil", name: "oil" },
            { id: 5, original: "Spices as required", name: "spices" }
        ],
        analyzedInstructions: [{
            steps: [
                { step: "Heat oil in a pan." },
                { step: "Add onion and cook until soft." },
                { step: "Add chopped tomatoes and spices. Cook until soft." },
                { step: "Add cooked rice and mix thoroughly." },
                { step: "Serve warm." }
            ]
        }],
        nutrition: { nutrients: [] }
    },
    {
        id: "demo-3",
        title: "Vegetable Pasta",
        image: "",
        summary: "A quick pasta dish with vegetables and a tomato-based sauce.",
        readyInMinutes: 30,
        servings: 2,
        vegetarian: true,
        vegan: false,
        glutenFree: false,
        dairyFree: true,
        extendedIngredients: [
            { id: 1, original: "200 g pasta", name: "pasta" },
            { id: 2, original: "1 tomato, chopped", name: "tomato" },
            { id: 3, original: "1 onion, chopped", name: "onion" },
            { id: 4, original: "1/2 cup mixed vegetables", name: "vegetables" },
            { id: 5, original: "Salt and herbs as required", name: "herbs" }
        ],
        analyzedInstructions: [{
            steps: [
                { step: "Boil pasta according to its package instructions." },
                { step: "Heat oil in a pan and cook the onion." },
                { step: "Add tomatoes and vegetables." },
                { step: "Add the cooked pasta and mix with the sauce." },
                { step: "Season and serve." }
            ]
        }],
        nutrition: { nutrients: [] }
    },
    {
        id: "demo-4",
        title: "Paneer Vegetable Curry",
        image: "",
        summary: "A vegetarian curry prepared with paneer and vegetables.",
        readyInMinutes: 35,
        servings: 3,
        vegetarian: true,
        vegan: false,
        glutenFree: true,
        dairyFree: false,
        extendedIngredients: [
            { id: 1, original: "200 g paneer, cubed", name: "paneer" },
            { id: 2, original: "2 tomatoes, chopped", name: "tomatoes" },
            { id: 3, original: "1 onion, chopped", name: "onion" },
            { id: 4, original: "1/2 cup vegetables", name: "vegetables" },
            { id: 5, original: "Spices as required", name: "spices" }
        ],
        analyzedInstructions: [{
            steps: [
                { step: "Heat oil in a pan and cook the onion." },
                { step: "Add tomatoes and spices." },
                { step: "Add vegetables and cook until tender." },
                { step: "Add paneer and simmer briefly." },
                { step: "Serve with rice or flatbread." }
            ]
        }],
        nutrition: { nutrients: [] }
    },
    {
        id: "demo-5",
        title: "Chicken Curry",
        image: "",
        summary: "A home-style chicken curry prepared with tomatoes and spices.",
        readyInMinutes: 45,
        servings: 3,
        vegetarian: false,
        vegan: false,
        glutenFree: true,
        dairyFree: true,
        extendedIngredients: [
            { id: 1, original: "300 g chicken", name: "chicken" },
            { id: 2, original: "2 tomatoes, chopped", name: "tomatoes" },
            { id: 3, original: "1 onion, chopped", name: "onion" },
            { id: 4, original: "Ginger and garlic", name: "ginger garlic" },
            { id: 5, original: "Spices as required", name: "spices" }
        ],
        analyzedInstructions: [{
            steps: [
                { step: "Heat oil in a pan and cook the onion." },
                { step: "Add ginger, garlic and spices." },
                { step: "Add tomatoes and cook until soft." },
                { step: "Add chicken and cook thoroughly until safely cooked." },
                { step: "Serve hot." }
            ]
        }],
        nutrition: { nutrients: [] }
    },
    {
        id: "demo-6",
        title: "Fresh Vegetable Salad",
        image: "",
        summary: "A refreshing salad made with fresh vegetables.",
        readyInMinutes: 15,
        servings: 2,
        vegetarian: true,
        vegan: true,
        glutenFree: true,
        dairyFree: true,
        extendedIngredients: [
            { id: 1, original: "1 cucumber, chopped", name: "cucumber" },
            { id: 2, original: "2 tomatoes, chopped", name: "tomatoes" },
            { id: 3, original: "1 carrot, grated", name: "carrot" },
            { id: 4, original: "Lemon juice", name: "lemon" },
            { id: 5, original: "Salt as required", name: "salt" }
        ],
        analyzedInstructions: [{
            steps: [
                { step: "Wash and prepare all vegetables." },
                { step: "Combine the vegetables in a bowl." },
                { step: "Add lemon juice and a little salt." },
                { step: "Mix and serve fresh." }
            ]
        }],
        nutrition: { nutrients: [] }
    },
    {
        id: "demo-7",
        title: "Vegetable Omelette",
        image: "",
        summary: "An egg-based dish with chopped vegetables.",
        readyInMinutes: 15,
        servings: 1,
        vegetarian: false,
        vegan: false,
        glutenFree: true,
        dairyFree: true,
        extendedIngredients: [
            { id: 1, original: "2 eggs", name: "eggs" },
            { id: 2, original: "1 small onion, chopped", name: "onion" },
            { id: 3, original: "1 tomato, chopped", name: "tomato" },
            { id: 4, original: "Salt and pepper", name: "seasoning" }
        ],
        analyzedInstructions: [{
            steps: [
                { step: "Beat the eggs in a bowl." },
                { step: "Add chopped onion, tomato and seasoning." },
                { step: "Heat a lightly oiled pan." },
                { step: "Pour in the mixture and cook thoroughly on both sides." },
                { step: "Serve warm." }
            ]
        }],
        nutrition: { nutrients: [] }
    },
    {
        id: "demo-8",
        title: "Chickpea Salad",
        image: "",
        summary: "A simple salad prepared with chickpeas and fresh vegetables.",
        readyInMinutes: 15,
        servings: 2,
        vegetarian: true,
        vegan: true,
        glutenFree: true,
        dairyFree: true,
        extendedIngredients: [
            { id: 1, original: "1 cup cooked chickpeas", name: "chickpeas" },
            { id: 2, original: "1 tomato, chopped", name: "tomato" },
            { id: 3, original: "1 cucumber, chopped", name: "cucumber" },
            { id: 4, original: "Lemon juice", name: "lemon" },
            { id: 5, original: "Salt as required", name: "salt" }
        ],
        analyzedInstructions: [{
            steps: [
                { step: "Place cooked chickpeas in a bowl." },
                { step: "Add chopped tomato and cucumber." },
                { step: "Add lemon juice and seasoning." },
                { step: "Mix well and serve." }
            ]
        }],
        nutrition: { nutrients: [] }
    }
];

export default demoRecipes;
