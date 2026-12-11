import express from "express";
import cors from 'cors'
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))

app.use(express.json({limit:"15kb"}));
app.use(express.urlencoded({extended:true,limit:"1001kb"}));
app.use(express.static("public"));
app.use(cookieParser())

// routes import
import userRouter from './routes/user.route.js';

app.use("/me/v1/users" , userRouter);



export {app};


