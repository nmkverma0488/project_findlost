import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddFoodRecipe() {
    const [recipeData, setRecipeData] = useState({
        title: '',
        time: '',
        ingredients: '',
        instruction: '',
        coverImage: ''
    })

    const navigate = useNavigate()

    const onHandleChange = (e) => {
        setRecipeData(pre => ({
            ...pre,
            [e.target.name]: e.target.value
        }))
    }

    const onHandleSubmit = async (e) => {
        e.preventDefault()

        try {
            const data = {
                ...recipeData,
                ingredients: recipeData.ingredients
                    .split(',')
                    .map(item => item.trim())
                    .filter(item => item !== '')
            }

            await axios.post("http://localhost:5000/recipe", data)

            alert("Recipe added successfully!")
            navigate("/")
        } catch (error) {
            console.log("Error adding recipe:", error.response?.data || error.message)
            alert("Unable to add recipe. Please try again.")
        }
    }

    return (
        <div className='container'>
            <form className='form' onSubmit={onHandleSubmit}>

                <div className='form-control'>
                    <label>Title</label>
                    <input
                        type="text"
                        className='input'
                        name="title"
                        value={recipeData.title}
                        onChange={onHandleChange}
                        required
                    />
                </div>

                <div className='form-control'>
                    <label>Time</label>
                    <input
                        type="text"
                        className='input'
                        name="time"
                        value={recipeData.time}
                        onChange={onHandleChange}
                        placeholder="Example: 30 minutes"
                        required
                    />
                </div>

                <div className='form-control'>
                    <label>Ingredients</label>
                    <textarea
                        className='input-textarea'
                        name="ingredients"
                        rows="5"
                        value={recipeData.ingredients}
                        onChange={onHandleChange}
                        placeholder="Paneer, Butter, Tomato, Onion"
                        required
                    />
                </div>

                <div className='form-control'>
                    <label>Instructions</label>
                    <textarea
                        className='input-textarea'
                        name="instruction"
                        rows="5"
                        value={recipeData.instruction}
                        onChange={onHandleChange}
                        placeholder="Write recipe instructions..."
                        required
                    />
                </div>

                <div className='form-control'>
                    <label>Recipe Image</label>
                    <select
                        className='input'
                        name="coverImage"
                        value={recipeData.coverImage}
                        onChange={onHandleChange}
                        required
                    >
                        <option value="">Select Recipe Image</option>
                        <option value="burger-1.webp">Burger</option>
                        <option value="cheesePizza.jpg">Cheese Pizza</option>
                        <option value="chote bature.jpg">Chole Bhature</option>
                        <option value="Dosa.jpg">Dosa</option>
                        <option value="noodles.avif">Noodles</option>
                        <option value="Paneer Butter Masala.jpg">Paneer Butter Masala</option>
                        <option value="White Sause pasta.jpg">White Sauce Pasta</option>
                        <option value="cheesePizza.jpg">CheesePizza</option>
                        <option value="red sauce pasta.jpg">RedSaucePasta</option>
                    </select>
                </div>

                <button type="submit">Add Recipe</button>

            </form>
        </div>
    )
}