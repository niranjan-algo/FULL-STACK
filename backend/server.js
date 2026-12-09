const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
dotenv.config()
connectDB()

const errormiddleware = require("./middleware/errorhandlemiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const app = express()
const allowedorigins = [
    "http://localhost:5173",
    "https://full-stack-five-nu.vercel.app"
];
const
    corsOptions = {
        origin: function(origin, callback) {
            if (!origin) {
                return callback(null, true)
            }
            if (allowedorigins.includes(origin)) {
                callback(null, true);
            } else {
                callback(new Error("Not allowed by CORS"))
            }
        },
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    };
app.use(cors(corsOptions));
app.use(express.json());
app.use(limiter);
app.use("/api/auth", limiter, authRoutes);
app.use("/api/user", userRoutes);
app.use(errormiddleware);

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})

app.listen(5001, () =>
    console.log("Server is running in 5001")
)