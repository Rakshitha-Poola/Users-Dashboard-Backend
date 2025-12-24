import mongoose from "mongoose";

const geoSchema = new mongoose.Schema({
    lat:{
        type:String,
        required:true
    },
    lng:{
        type:String,
        required:true
    }
})

const addressSchema = new mongoose.Schema({
    city:{
        type:String,
        required:true
    },
    zipcode:{
        type:String,
        required:true
    },
    geo:[geoSchema]
})

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    company:{
        type:String,
        required:true
    },
    address:[addressSchema]
})

export const User = mongoose.model("User", userSchema)