const User = require("../models/user")
const getUserbyId = async(req, res) => {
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


const
    updateuserprofile = async(req, res, next) => {
        try {

            const { id, name, email, age } = req.body;
            const update = {}
            if (id === undefined) {
                return res.status(400).json({
                    success: false,
                    message: "need id to update"
                })
            }
            if (name !== undefined) update.newname = name;
            if (email !== undefined) update.newemail = email;
            if (age !== undefined) update.newage = age;
            if (Object.keys(update).length == 0) {
                return res.status(400).json({
                    success: false,
                    message: "No valid fields provided for update" || "N0 new data for update",
                })
            }
            console.log(update)
            const updateuser = await user.findByIdAndUpdate(
                req.user.id,
                update, {
                    new: true,
                    runValidators: true
                }.select("-password")
            )
            if (!updateduser) {
                return res.status(404).json({
                    success: true,
                    message: "no user id is found"
                })
            }
            res.status(200).json({
                success: true,
                message: "data updated"
            })
        } catch (error) {
            next(error)
        }
    }

module.exports = { getUserbyId, updateuserprofile };