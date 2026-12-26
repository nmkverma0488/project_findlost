import React from 'react'
import profileImg from '../assets/profile image.jpg'
import foodBanner from '../assets/foodrecipe.avif'
import burger from '../assets/burger-1.webp'
import pizza from '../assets/cheesePizza.jpg'
import choleBhature from '../assets/chote bature.jpg'
import dosa from '../assets/Dosa.jpg'
import noodles from '../assets/noodles.avif'
import paneer from '../assets/Paneer Butter Masala.jpg'
import pasta from '../assets/White Sause pasta.jpg'
import CheesePizza from '../assets/cheesePizza.jpg'
import { useLoaderData } from 'react-router-dom'

const foodImages = {
    'burger-1.webp': burger,
    'cheesePizza.jpg': pizza,
    'chote bature.jpg': choleBhature,
    'Dosa.jpg': dosa,
    'noodles.avif': noodles,
    'Paneer Butter Masala.jpg': paneer,
    'White Sause pasta.jpg': pasta,
    'cheesePizza.jpg':CheesePizza,
    'red sauce pasta':RedSaucePasta,
    'foodrecipe.avif': foodBanner
}

export default function RecipeDetails() {
    const recipe = useLoaderData()

    return (
        <div className='outer-container'>
            <div className='profile'>
                <img
                    src={profileImg}
                    width="50px"
                    height="50px"
                    alt="Profile"
                />
                <h5>Food Recipe</h5>
            </div>

            <h3 className='title'>{recipe.title}</h3>

            <img
                src={foodImages[recipe.coverImage] || foodBanner}
                width="220px"
                height="200px"
                alt={recipe.title}
            />

            <div className='recipe-details'>
                <div className='ingredients'>
                    <h4>Ingredients</h4>
                    <ul>
                        {recipe.ingredients?.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className='instructions'>
                    <h4>Instructions</h4>
                    <span>{recipe.instruction}</span>
                </div>
            </div>
        </div>
    )
}