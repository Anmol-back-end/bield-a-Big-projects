import rajestaerUser from "../controllers/user.controllers.js";
import { Router } from 'express';
import { upload } from '../middlewares/multer.middlewares.js';
import { loginUser } from "../controllers/Login.controller.js";
import { logout } from "../controllers/Log.out.controller.js";
import { verifyJWT } from "../middlewares/Auth.middleware.js";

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

router.route("/login").post(loginUser)

router.route("/logout").post(verifyJWT, logout)

export default router;








