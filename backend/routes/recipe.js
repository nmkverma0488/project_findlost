const express=require("express")
const{getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe}=require("../controller/recipe")
const router=express.Router()


router.get("/",getRecipes)//get all recipes

router.get("/:id",getRecipe)//get all recipes by id

router.post("/",addRecipe)//add the recipe

router.put("/:id",editRecipe)//edit recipes

router.delete("/:id",deleteRecipe)//delte recipes

module.exports=router