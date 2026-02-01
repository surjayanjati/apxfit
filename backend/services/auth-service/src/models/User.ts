import mongoose, { Document, Schema, Model } from 'mongoose';


export interface IUser extends Document {
  email: string;
    role: string;
    otp:number | null;  
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema: Schema<IUser> = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  role: { 
    type: String,
    required: true,
    default: 'user'
  },
  otp: {
    type: Number,
    default: null
  },
  name: {
    type: String,
    required: true,
    trim: true
  },

},{timestamps:true});




const User: Model<IUser> = mongoose.model<IUser>('User', userSchema);

export default User;
