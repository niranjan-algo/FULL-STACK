const express = require("express")
const router = express.Router();

const { registerUser, loginUser, getUser } = require("../controller/userController")
router.post("/login", loginUser);
router.post("/register", registerUser);
router.get("/getUser", getUser)

module.exports = router;