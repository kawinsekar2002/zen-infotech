import User, { IUserDocument } from "../model/user";
import { Request, Response } from "express";
import mongoose from "mongoose";
import { status } from "../constants/user.constants";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

export const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password, fk_role_id } = req.body; 
        console.log("ulla vathutan");
        const created_by = req.body.userId;  // Assuming userId is set in req.body by authentication middleware
        const updated_by = req.body.userId;
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser: IUserDocument = new User({
            name,
            email,  
            password: hashedPassword,
            fk_role_id: new mongoose.Types.ObjectId(fk_role_id),
            create_at: new Date(),
            update_at: new Date(),
            status: status.ACTIVE,
            created_by: new mongoose.Types.ObjectId(created_by),
            updated_by: new mongoose.Types.ObjectId(updated_by)
        });

        const savedUser = await  newUser.save();
        res.status(201).json({ message: "User created successfully", user: savedUser });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};  

export const getUsers = async (req: Request, res: Response) => {    
    try {
        const { status ,sortBy ,search  } = req.query;
        const query: any = {};
        if (status) {
            query.status = Number(status);
        }   
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } }
            ];
        }
       // Sort logic
        const sort: any = {};

        if (sortBy === "asc") {
            sort.updated_by = -1;   // your requirement
        } 
        else if (sortBy === "desc") {
            sort.updated_by = 1;    // your requirement
        }

        const users = await User.find(query).sort(sort);
        res.status(200).json(users);
    } catch (error) {   
        res.status(500).json({ message: "Internal server error", error });
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId).select("-password"); // Exclude password field
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};
export const updateUser = async (req: Request, res: Response) => {
    try {
        const userId = req.params.id;
        console.log("home come in")
        const { name, email, fk_role_id, status: userStatus } = req.body;
        const updated_by = req.body.userId; // Assuming userId is set in req.body by authentication middleware          
        const updateData: any = {
            update_at: new Date(),
            updated_by: new mongoose.Types.ObjectId(updated_by)
        };
        if (name) updateData.name = name;
        if (email) updateData.email = email;
        if (fk_role_id) updateData.fk_role_id = new mongoose.Types.ObjectId(fk_role_id);
        if (userStatus !== undefined) updateData.status = userStatus;

        
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { new: true }
        ).select("-password"); // Exclude password field
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }       
};  

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const userId = req.params.id;
        const deletedUser = await User.findByIdAndDelete(userId);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};  

export const statusUpdate =async (req:Request,res:Response)=>{
    try {
        const userId = req.params.id;
        const { status } = req.body;
        const updated_by = req.body.userId; // Assuming userId is set in req.body by authentication middleware

        const updateData: any = {
            updated_at: new Date(),
            updated_by: new mongoose.Types.ObjectId(updated_by),
        };
        if (status !== undefined) updateData.status = status;
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { new: true }
        ).select("-password"); // Exclude password field

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User status updated successfully", user: updatedUser });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};