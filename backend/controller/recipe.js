const Recipes = require("../models/recipe")

// Get all recipes
const getRecipes = async (req, res) => {
    const recipes = await Recipes.find()
    return res.json(recipes)
};

// Get recipe by ID
const getRecipe = async (req, res) => {
    const recipe = await Recipes.findById(req.params.id)

    if (!recipe) {
        return res.status(404).json({ message: "Recipe not found" })
    }

    return res.json(recipe)
};

// Add new recipe
const addRecipe = async (req, res) => {
    const { title, ingredients, instruction, time, coverImage } = req.body

    if (!title || !Array.isArray(ingredients) || ingredients.length === 0 || !instruction || !time || !coverImage) {
        return res.status(400).json({ message: "Required fields can't be empty" })
    }

    const newRecipe = await Recipes.create({
        title,
        ingredients,
        instruction,
        time,
        coverImage
    })

    return res.status(201).json(newRecipe)
};

// Edit recipe
const editRecipe = async (req, res) => {
    const { title, ingredients, instruction, time, coverImage } = req.body

    try {
        const recipe = await Recipes.findByIdAndUpdate(
            req.params.id,
            { title, ingredients, instruction, time, coverImage },
            { new: true, runValidators: true }
        )

        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" })
        }

        return res.status(200).json(recipe)
    }
    catch (err) {
        return res.status(500).json({ message: "Error updating recipe", error: err.message })
    }
};

// Delete recipe
const deleteRecipe = async (req, res) => {
    try {
        const recipe = await Recipes.findByIdAndDelete(req.params.id)

        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" })
        }

        return res.status(200).json({ message: "Recipe deleted successfully" })
    }
    catch (err) {
        return res.status(500).json({ message: "Error deleting recipe", error: err.message })
    }
};

module.exports = { getRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe };