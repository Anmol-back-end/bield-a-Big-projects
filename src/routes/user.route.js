import rajestaerUser from "../controllers/user.controllers.js";
import {Router}from 'express';
import {upload} from '../middlewares/multer.middlewares.js';

const router = Router();

router.route("/rejester").post(
    upload.fields([
        {
            name:"avatar",
            maxCount:1
        },
        {
            name:"coverImage",
            maxCount:1
        }
    ]),
    rajestaerUser
)

export default router;








