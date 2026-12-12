import rajestaerUser from "../controllers/user.controllers.js";
import { Router } from 'express';
import { upload } from '../middlewares/multer.middlewares.js';
import { loginUser } from "../controllers/Login.controller.js";
import { logout } from "../controllers/Log.out.controller.js";
import { verifyJWT } from "../middlewares/Auth.middleware.js";
import { requestGenerateAccessToken } from "../controllers/user.controllers.js";
import { changecurrantPassword } from "../controllers/changepassword.ctl.js";
import { getCurrentUser } from "../controllers/currentuser.ctl.js";
import { updateAccountDetails } from "../controllers/updateAcountDetails.ctl.js";
import { updateAvatar, updatecoverImage } from "../controllers/updateAvatarAndCoverImage.ctl.js";


const router = Router();

router.route("/rejester").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverImage",
            maxCount: 1
        }
    ]),
    rajestaerUser
)

// secoure route for login and logout
router.route("/login").post(loginUser);

router.route("/logout").post(verifyJWT, logout);

router.route("/refresh-token").post(requestGenerateAccessToken);

router.route("/changepassword").post(verifyJWT, changecurrantPassword);

router.route("/currentuser").get(verifyJWT, getCurrentUser);

router.route("/updateaccountdetails").put(verifyJWT, updateAccountDetails);

router.route("/updateavatar").put(verifyJWT, upload.single("avatar"), updateAvatar);

router.route("/updatecoverimage").put(verifyJWT, upload.single("coverImage"), updatecoverImage);

export default router;








