const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
     type: String,
      required: [true, "Name is required"],
      trim: true,
      lowercase: true,
      unique: [true, "Name already exists"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
    match: [/\S+@\S+\.\S+/, "Please use a valid email address"],
    unique: [true, "Email is already exists"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters long"],
  },
  role: {
    type: String,
    enum: ["user", "artist"],
    default: "user",
  },
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
