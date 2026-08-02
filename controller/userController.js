import express from "express";
import User from "../models/userModel.js";
import asyncHandler from "express-async-handler";
import generateToken    from "../utils/generateToken.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";



//Auth User
export const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))){
        generateToken(res, user._id);
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            message: "User authenticated successfully",
        });
    } else {
        res.status(401);
        throw new Error("Invalid email or password");
    }   
});


//Register User
export const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    //Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error("User already exists");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });
    if (user) {
        generateToken(res, user._id);
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
        });
    } else {
        res.status(400);
        throw new Error("Invalid user data");
    }
    res.status(201).json({ message: "User registered successfully" });
});



//Logout User
export const logoutUser = asyncHandler(async (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0),
    });

    res.status(200).json({ message: "User logged out successfully" });
});

 

//Get user profile @Private Route
export const getUserProfile = asyncHandler(async (req, res) => {
    const user = { _id: req.user._id, name: req.user.name, email: req.user.email };


    res.status(200).json({user});
});


//Update User Profile @Private Route
export const updateUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        if (req.body.password) {
            //const hashedPassword = await bcrypt.hash(req.body.password, 10);
            user.password = req.body.password;
        }
        const updatedUser = await user.save();
        res.status(200).json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
        });
    } else {
        res.status(404);
        throw new Error("User not found");
    }
    
    res.status(200).json({ message: "User profile updated successfully" });
}); 