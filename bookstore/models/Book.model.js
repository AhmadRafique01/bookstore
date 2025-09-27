import mongoose, { mongo } from "mongoose";


//create Schema
const bookSchema=new mongoose.Schema({
name:String,
price:Number,
category:String,
image:String,
title:String,


})

//create model

const Book=mongoose.model("Book",bookSchema);

export default Book;