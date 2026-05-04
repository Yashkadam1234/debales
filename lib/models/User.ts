import mongoose, { Schema, models, model } from "mongoose";

export enum UserRole {
  ADMIN = "admin",
  MEMBER = "member",
}

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.MEMBER,
    },
  },
  { timestamps: true }
);

const User = models.User || model("User", UserSchema);

export default User;