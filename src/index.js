import {connectDB} from './db/index.js'

try {
    await connectDB()
} catch (error) {
    console.log("MongoDB connection faild:",error);
    process.exit(1);
}


/*
import mongoose from "mongoose";
import {DB_NAME} from './constants'
import express from 'express';


const app = express();

;( async () => {
   try {
    await mongoose.connect(`${process.env.MONGODB_URI}${DB_NAME}`)
    app.on("error" , (error) => {
        console.log("errr",error);
        throw error
    })

    app.listen(process.env.PORT , () => {
        console.log(`app is listing on port ${process.env.PORT}`)
    })

   } catch (error) {
    console.log("error",error);
    throw error
   }
})()
*/