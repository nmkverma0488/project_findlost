const express = require("express")
const cors = require("cors")
const app = express()
require("dotenv").config()
const connectDb = require("./config/connectionTemp")
const PORT = process.env.PORT || 3000

app.use(cors({ origin: "http://localhost:5173" }))
app.use(express.json())

app.use("/", require("./routes/user"))
app.use("/recipe", require("./routes/recipe"))

connectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`app is listening on port ${PORT}`)
    })
}).catch((err) => {
    console.log("Database connection failed:", err)
})