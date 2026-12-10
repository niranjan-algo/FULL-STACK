const express = require("express")
const router = express.Router();
const {
    getUserbyId,
    getTaskAssignees,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

router.get("/getUserbyId",
    authmiddleware,
    authorizedrole("admin"),
    getUserbyId
)

router.get(
    "/task-assignees",
    authmiddleware,
    authorizedrole("admin"),
    getTaskAssignees
);

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)

router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);
router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);
module.exports = router;