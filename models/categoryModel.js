import mongoose from "mongoose";

const categorySchema = mongoose.Schema({
    name: {
        type: String,
        required:true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    description: {
        type: String,
        trim: true,
    },
    image: {
        type: String,
        default: "/assets/images/default-cat.png",
    },
    status: {
        type: String,
        enum: ["active","inactive"],
        default: "active",
    },
},{timestamps: true})

const categoryModel = mongoose.model("categoryTbl",categorySchema);

export default categoryModel;