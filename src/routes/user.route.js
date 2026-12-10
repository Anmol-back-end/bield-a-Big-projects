import rajestaerUser from "../controllers/user.controllers.js";
import {Router}from 'express';

const router = Router();

router.route("/rejester").post(rajestaerUser)


export default router;








