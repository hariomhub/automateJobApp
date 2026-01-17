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

  credentials?: {
    linkedin?: { email: string; password: string };
    naukri?: { email: string; password: string };
    indeed?: { email: string; password: string };
  };
}

const UserSchema = new Schema<IUser>(
  {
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

    // 🔐 NEW FIELD
    credentials: {
      linkedin: {
        email: String,
        password: String, // encrypted
      },
      naukri: {
        email: String,
        password: String, // encrypted
      },
      indeed: {
        email: String,
        password: String, // encrypted
      },
    },
  },
  { timestamps: true }
);

// Prevent model recompilation
const User: Model<IUser> =
  (mongoose.models.User as Model<IUser>) || mongoose.model<IUser>('User', UserSchema);

export default User;
