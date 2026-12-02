const express = require("express")
const router = express.Router();
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const { registerUser, loginUser, getUser } = require("../controller/userController")
router.post("/login", loginUser);
router.post("/register", registerUser);
router.get("/getUser", getUser)

router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getUser
)
module.exports = router;