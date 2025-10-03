import mongoose from "mongoose";


export const connectDB=async ()=>{

    try{
            await mongoose.connect("mongodb://127.0.0.1:27017/chaty");
    console.log("mogodb connected")
    }catch(error){
        console.log("mongo connection error:",error);
    }
   
}