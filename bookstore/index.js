import express from "express"
import dotenv from"dotenv"
import mongoose from "mongoose";
const app=express();
dotenv.config();
import bookroute from "./routes/book.route.js"
import cors from "cors";
app.use(cors())

//dotenve variables 
const port=process.env.PORT||3000;
const DB_URI=process.env.MONGODB_URI;

//connect to mongodb
try {
    mongoose.connect(DB_URI)
    console.log("Mongo db is connected !!!")
    
} catch (error) {
    console.log(error)
}

//api
app.use("/book",bookroute)

app.listen(port,()=>{

    console.log("app is running:",port)
}

)