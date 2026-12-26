import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function EditRecipe() {
    const [recipeData, setRecipeData] = useState({
        title: '',
        ingredients: '',
        instruction: '',
        time: '',
        coverImage: ''
    })

    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/recipe/${id}`)
                const res = response.data

                setRecipeData({
                    title: res.title || '',
                    ingredients: Array.isArray(res.ingredients)
                        ? res.ingredients.join(", ")
                        : res.ingredients || '',
                    instruction: res.instruction || '',
                    time: res.time || '',
                    coverImage: res.coverImage || ''
                })
            } catch (error) {
                console.log("Error fetching recipe:", error.response?.data || error.message)
                alert("Unable to load recipe.")
            }
        }

        getData()
    }, [id])

    const onHandleChange = (e) => {
        setRecipeData(pre => ({
            ...pre,
            [e.target.name]: e.target.value
        }))
    }

    const onHandleSubmit = async (e) => {
        e.preventDefault()

        try {
            const token = localStorage.getItem("token")

            const data = {
                ...recipeData,
                ingredients: recipeData.ingredients
                    .split(',')
                    .map(item => item.trim())
                    .filter(item => item !== '')
            }

            await axios.put(
                `http://localhost:5000/recipe/${id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            alert("Recipe updated successfully!")
            navigate("/myRecipe")
        } catch (error) {
            console.log("Error updating recipe:", error.response?.data || error.message)
            alert("Unable to update recipe.")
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
                        onChange={onHandleChange}
                        value={recipeData.title}
                        required
                    />
                </div>

                <div className='form-control'>
                    <label>Time</label>
                    <input
                        type="text"
                        className='input'
                        name="time"
                        onChange={onHandleChange}
                        value={recipeData.time}
                        required
                    />
                </div>

                <div className='form-control'>
                    <label>Ingredients</label>
                    <textarea
                        className='input-textarea'
                        name="ingredients"
                        rows="5"
                        onChange={onHandleChange}
                        value={recipeData.ingredients}
                        required
                    />
                </div>

                <div className='form-control'>
                    <label>Instructions</label>
                    <textarea
                        className='input-textarea'
                        name="instruction"
                        rows="5"
                        onChange={onHandleChange}
                        value={recipeData.instruction}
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
                        
                    </select>
                </div>

                <button type="submit">Edit Recipe</button>
            </form>
        </div>
    )
}