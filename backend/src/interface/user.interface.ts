
export default User;
import mongoose from "mongoose";
import  User  from "../model/user";
export interface IUser {
    name: string;
    email: string;
    password: string;
    fk_role_id: mongoose.Types.ObjectId;
    create_at: Date;
    user_type: number;
    update_at: Date;
    status: number;
    updated_by: mongoose.Types.ObjectId;
    created_by: mongoose.Types.ObjectId;
}