const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
dotenv.config()
connectDB()

const errormiddleware = require("./middleware/errorhandlemiddleware")

const app = express()
app.use(cors())
app.use(express.json())
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes)
app.use(errormiddleware)

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})

app.listen(5001, () =>
    console.log("Server is running in 5001")
)