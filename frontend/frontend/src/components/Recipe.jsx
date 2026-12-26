import React, { useEffect, useState } from 'react'
import { Link, useLoaderData, useNavigate } from 'react-router-dom'
import { BsStopwatchFill } from "react-icons/bs"
import { FaHeart } from "react-icons/fa6"
import { FaEdit } from "react-icons/fa"
import { MdDelete } from "react-icons/md"
import axios from 'axios'
 
import foodBanner from '../assets/foodrecipe.avif'
import burger from '../assets/burger-1.webp'
import pizza from '../assets/cheesePizza.jpg'
import choleBhature from '../assets/chote bature.jpg'
import dosa from '../assets/Dosa.jpg'
import noodles from '../assets/noodles.avif'
import paneer from '../assets/Paneer Butter Masala.jpg'
import pasta from '../assets/White Sause pasta.jpg'
import CheezePizza from '../assets/cheesePizza.jpg'
import Redsaucepasta from '../assets/red sauce pasta.jpg'


const foodImages = {
    'burger-1.webp': burger,
    'cheesePizza.jpg': pizza,
    'chote bature.jpg': choleBhature,
    'Dosa.jpg': dosa,
    'noodles.avif': noodles,
    'Paneer Butter Masala.jpg': paneer,
    'White Sause pasta.jpg': pasta,
    'cheezePizza.jpg':CheezePizza,
     'red sauce pasta':RedSaucePasta,
    'foodrecipe.avif': foodBanner
}

export default function RecipeItems() {
    const recipes = useLoaderData()
    const [allRecipes, setAllRecipes] = useState([])
    const [favItems, setFavItems] = useState(
        JSON.parse(localStorage.getItem("fav")) || []
    )

    const path = window.location.pathname === "/myRecipe"
    const navigate = useNavigate()

    useEffect(() => {
        setAllRecipes(recipes || [])
    }, [recipes])

    const onDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/recipe/${id}`)

            setAllRecipes(prev => prev.filter(recipe => recipe._id !== id))

            const updatedFav = favItems.filter(recipe => recipe._id !== id)
            setFavItems(updatedFav)
            localStorage.setItem("fav", JSON.stringify(updatedFav))
        } catch (error) {
            console.log("Delete error:", error.message)
        }
    }

    const favRecipe = (item) => {
        const exists = favItems.some(recipe => recipe._id === item._id)

        const updatedFav = exists
            ? favItems.filter(recipe => recipe._id !== item._id)
            : [...favItems, item]

        setFavItems(updatedFav)
        localStorage.setItem("fav", JSON.stringify(updatedFav))
    }

    return (
        <div className='card-container'>
            {allRecipes.map((item) => (
                <div
                    key={item._id}
                    className='card'
                    onDoubleClick={() => navigate(`/recipe/${item._id}`)}
                >
                    <img
                        src={foodImages[item.coverImage] || foodBanner}
                        width="120px"
                        height="100px"
                        alt={item.title}
                    />

                    <div className='card-body'>
                        <div className='title'>{item.title}</div>

                        <div className='icons'>
                            <div className='timer'>
                                <BsStopwatchFill /> {item.time}
                            </div>

                            {!path ? (
                                <FaHeart
                                    onClick={() => favRecipe(item)}
                                    style={{
                                        color: favItems.some(
                                            recipe => recipe._id === item._id
                                        ) ? "red" : ""
                                    }}
                                />
                            ) : (
                                <div className='action'>
                                    <Link
                                        to={`/editRecipe/${item._id}`}
                                        className="editIcon"
                                    >
                                        <FaEdit />
                                    </Link>

                                    <MdDelete
                                        onClick={() => onDelete(item._id)}
                                        className='deleteIcon'
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}