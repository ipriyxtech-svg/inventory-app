import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true, // 🔥 auto lowercase
      trim: true,      // 🔥 space remove
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  {
    timestamps: true, // 🔥 createdAt, updatedAt auto
  }
);

export default mongoose.models.User ||
  mongoose.model("User", UserSchema);