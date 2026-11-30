const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")

const app = express()
app.use(cors())
app.use(express.json())
const userRoutes = require("./routes/userRoutes")
dotenv.config()
connectDB()
app.use("/api/user", userRoutes);

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})

app.listen(5001, () =>
    console.log("Server is running in 5001")
)