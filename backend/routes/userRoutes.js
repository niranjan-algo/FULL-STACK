const express = require("express")
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const { getUserbyId } = require("../controller/usercontroller");
router.get("/getUserbyId",
    authmiddleware,
    authorizedrole("admin"),
    getUserbyId
)
module.exports = router;