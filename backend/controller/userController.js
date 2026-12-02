const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()

const registerUser = async(req, res) => {
    try {
        const { name, email, password, age } = req.body
            // if (!name || !email || !password || !age) {
            //return res.status(400).json({
            //success: false,
            //  message: "All Fields are required"
            //})
            //   }
        const existinguser = await User.findOne({ email })

        console.log(existinguser)
        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Email already exist"
            })
        }
        const hashedpassword = await bcrypt.hash(password, 10)
        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message,
            })
        }
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exist",
            })
        }
        res.status(500).json({
            success: false,
            message: "Registration Failed",
            data: error
        })

    }
}

const loginUser = async(req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "no user id found"
            })
        }
        const validpassword = await bcrypt.compare(password, user.password)
        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "password is wrong"
            })
        }
        const token = jwt.sign({
                id: user._id,
                role: "user"
            },
            process.env.JWT_SECRETS, {
                expiresIn: "1d"
            }

        )

        res.status(200).json({
            success: true,
            message: "login success",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                token: token,
                age: user.age
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error
        })
    }
}

const getUser = async(req, res) => {
    try {
        const users = await User.find().select("-password")
        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}


module.exports = { registerUser, loginUser, getUser };