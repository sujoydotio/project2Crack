const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    image:{
        type:String,
        required:true
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
  },{ timestamps: true },);

const postModel = mongoose.model("post", postSchema);

module.exports = postModel;
