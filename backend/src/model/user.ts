import mongoose, { Document } from "mongoose";
import { IUser } from "../interface/user.interface";

export interface IUserDocument extends IUser, Document {}

import { status } from "../constants/user.constants";
 
export const UserSchema = new mongoose.Schema(
    {   
        name: {
            type: String,
        },
        email: {
            type: String,
        },
        user_type: {
            type: Number,
            default: 0
        },
        password: {
            type: String,
        },
        fk_role_id:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Role'
        },
        create_at: {
            type: Date,
        },
        update_at: {
            type: Date,
        },
        status: {
            type: Number,
            default: status.ACTIVE
        },
        updated_by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        created_by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        }
    }
);
const User = mongoose.model<IUserDocument>("User", UserSchema);
export default User;
