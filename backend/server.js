const express=require("express")
const app=express()
require("dotenv").config()
const connectDb=require("./config/connectionTemp")
const PORT=process.env.PORT || 3000

app.use(express.json())
app.use("/recipe",require("./routes/recipe"))

connectDb().then(()=>{
    app.listen(PORT,()=>{
        console.log(`app is listening on port ${PORT}`)
    })
}).catch((err)=>{
    console.log("Database connection failed:",err)
})