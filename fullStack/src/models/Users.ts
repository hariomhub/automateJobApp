import mongoose, { Schema, Document, Model } from 'mongoose';


export interface IUser extends Document {
clerkUserId: string;
name?: string;
email?: string;
phone?: string;
skills?: string[];
experience?: number;
preferences?: {
role?: string;
location?: string;
salary?: string;
};
resumeURL?: string;
}


const UserSchema = new Schema<IUser>({
clerkUserId: { type: String, required: true, unique: true },
name: String,
email: String,
phone: String,
skills: { type: [String], default: [] },
experience: Number,
preferences: {
role: String,
location: String,
salary: String,
},
resumeURL: String,
}, { timestamps: true });


// Prevent model recompilation in dev/hot-reload
const User: Model<IUser> = (mongoose.models.User as Model<IUser>) || mongoose.model<IUser>('User', UserSchema);
export default User;