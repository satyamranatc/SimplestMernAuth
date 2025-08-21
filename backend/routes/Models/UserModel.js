import mongoose from "mongoose";

let UserSchema = new mongoose.Schema({
    avatar:String,
    name:String,
    email:String,
    password:String
})

export default mongoose.model("UserModel",UserSchema);