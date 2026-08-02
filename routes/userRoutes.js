//import necessary modules
import express from "express";
import{authUser,registerUser,logoutUser,getUserProfile,updateUserProfile} from "../controller/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


//Auth User
router.post("/auth", authUser);

//Register User
router.post("/register", registerUser);

//Logout User
router.post("/logout", logoutUser);

//Get User Profile
router.get("/profile", protect,getUserProfile);

//Update User Profile
router.put("/profile",protect, updateUserProfile);

export default router;











