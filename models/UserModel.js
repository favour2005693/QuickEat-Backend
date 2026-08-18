import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: "String",
      require: true,
      trim: true,
    },

    email: {
      type: "String",
      require: true,
      trim: true,
      lowercase: true,
      unique: true,
    },

    password: {
      type: "String",
      require: true,
      minlength: 6,
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User