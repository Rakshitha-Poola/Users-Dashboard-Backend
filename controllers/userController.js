import mongoose from "mongoose";
import { User } from "../models/userModel.js";

export const addUser = async (req, res) => {
    try {
        const {name, email, phone, company, address} = req.body;
        if(!name || !email || !phone || !company || !address){
            return res.status(400).json({message:"All fields are required"})
        }
        const userExist = await User.findOne({email})
        if(userExist){
           return res.status(400).json({message:"User already Exists"})
        }
        const newUser = new User(req.body);
        await newUser.save();
    res.status(200).json({message:"User added successfully"})
    } catch (error) {
        console.log(`Error in addUser controller - ${error}`)
        res.status(500).json({message:"Internal Server Error"})
    }
}

export const getAllUser = async (req, res) => {
    try {
        const user = await User.find().lean();
        res.status(200).json(user)
    } catch (error) {
        console.log(`Error in getAllUser controller - ${error}`)
        res.status(500).json({message:"Internal Server Error"})
    }

}

export const getUserById = async (req, res) => {
    try {
        const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
       return res.status(400).json({message:"Invalid User Id"})
    }
    const user = await User.findById(id)
    if(!user){
        return res.status(404).json({message:"User not found"})
    }
    res.status(200).json(user)
    } catch (error) {
        console.log(`Error in getUserById controller - ${error}`)
        res.status(500).json({message:"Internal Server Error"})
    }

}

export const updateUser = async (req, res) => {
    try {
        const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({message:"Invalid User Id"})
    }
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }
    
    const updates = {};

    if (req.body.name) updates.name = req.body.name;
    if (req.body.email) updates.email = req.body.email;
    if (req.body.phone) updates.phone = req.body.phone;
    if (req.body.company) updates.company = req.body.company;
    if (req.body.address && req.body.address.length > 0) {
      updates["address.0.city"] = req.body.address[0].city;
      updates["address.0.zipcode"] = req.body.address[0].zipcode;

      if (req.body.address[0].geo?.length > 0) {
        updates["address.0.geo"] = req.body.address[0].geo;
      }
    }
    const updatedUser = await User.findByIdAndUpdate(
        id,
        {$set: updates},
        {new:true, runValidators:true}
    )
    res.status(200).json(updatedUser)
    } catch (error) {
        console.log(`Error in update User controller - ${error}`);
       return res.status(500).json({message:"Internal Server Error"})
    }

}

export const deleteUser = async (req, res) => {
    try {
        const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({message:"Invalid User Id"})
    }
    const user = await User.findByIdAndDelete(id)
    if(!user){
        res.status(404).json({message:"User Not Found"})
    }
    res.status(200).json({message:"User deleted successfully"})
    } catch (error) {
        console.log(`Error in delete user controller - ${error}`)
        return res.status(500).json({message:"Internal Server Error"})
    }
}