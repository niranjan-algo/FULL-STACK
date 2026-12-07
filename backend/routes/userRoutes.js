const express = require("express")
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const { getUserbyId, updateuserprofile } = require("../controller/usercontroller");
router.get("/getUserbyId",
    authmiddleware,
    authorizedrole("admin"),
    getUserbyId
)

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)
module.exports = router;