const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const errormiddleware = require("./middleware/errorhandlemiddleware");
const limiter = require("./middleware/ratelimitmiddleware");

const taskroutes = require("./routes/taskRoutes");

const app = express();

const allowedorigins = [
    "http://localhost:5173",
    "https://full-stack-five-nu.vercel.app"
];

const corsOptions = {
    origin: function(origin, callback) {
        if (!origin || allowedorigins.includes(origin)) {
            return callback(null, true);
        }
        callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(limiter);

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/tasks", taskroutes);

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    });
});

app.use(errormiddleware);
connectDB();

app.listen(5000, () =>
    console.log("Server is running in 5000")
)