// DOB,Bio,Image

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
  },
  terms: {
    type: Boolean,
    required: true,
  },
  role: {
    type: String,
    enum: ["user", "admin", "guest"],
    default: "user",
  },
  profileImg: {
    type: String,
    default: "/assets/images/users/1.jpg",
  },
  bio: {
    type: String,
    default: "Hello! I am using this amazing Blog App.",
  },
  dob: {
    type: String,
    default: "Not Specified",
  },
});

const userModel = mongoose.model("userTbl", userSchema);

export default userModel;
