import mongoose from "mongoose";

export const connectDb=async()=>{
    try {
        const url=process.env.DB_URL
        const connect=await mongoose.connect(url);
         console.log(`---MongoDB connected---`)
    } catch (error) {
        console.log("Error in connecting-",error)
    }
}