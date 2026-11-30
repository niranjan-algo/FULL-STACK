const User = require("../models/user")

const registerUser = async(req, res) => {
    try {
        const { name, email, password, age } = req.body
        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "All Fields are required"
            })
        }
        const existinguser = await User.findOne({ email })
        console.log(existinguser)
        if (existinguser) {
            returnres.status(409).json({
                success: false,
                message: "Email already exist"
            })
        }
        const data = new User({
            name,
            email,
            password,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration Failed",
            data: error
        })

    }
}

module.exports = { registerUser }