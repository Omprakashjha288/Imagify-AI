import mongoose from "mongoose";

const connectDB = async ()=>{
    mongoose.connection.on('connected',()=>{
        console.log("DataBase connected Successfully!!")
    })
    await mongoose.connect(`${process.env.MONGODBURI}/imagify `)
}

export default connectDB