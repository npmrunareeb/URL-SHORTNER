import mongoose from "mongoose" ;
import config from "./config.js" ;
const connectDb = async () => {
    mongoose.connect(config.MONGO_URI)
    console.log("Database connected successfully")
} 

export default connectDb ;

     