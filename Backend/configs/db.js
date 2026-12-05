import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
    mongoose.connection.on('connected',()=> console.log("dbs connected"));
    await mongoose.connect(`${process.env.MONGODB}Alphagpt`);
    }catch(err){
        console.log(err);

    }
}

export default connectDB;