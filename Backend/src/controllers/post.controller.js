const postModel = require("../models/post.model");
const { uploadFile } = require("../services/storage.service");

async function createPost2(req, res) {

  const { title, description } = req.body;
  const imageFile = req.files.image?.[0];

  if (!imageFile) {
    return res.status(400).json({
      message: "Image is required",
    });
  }

   const imageResult = await uploadFile(
    imageFile.buffer.toString("base64")
  );

  const post = await postModel.create({
    image: imageResult.url,
    title,
    description,
    author: req.user.id,
  });

  res.status(201).json({
    message: "Post created successfully",
    post: {
      id: post._id,
      image: post.image,
      title: post.title,
      description: post.description,
      author: post.author,
    },
  });
}

async function getAllPosts(req, res) {
  const posts = await postModel.find();

  res.status(200).json({
    message: "Posts fetched successfully",
    posts,
  });
}

async function updatePost(req, res) {

 // Only users can update user posts
  if (req.user.role !== "user") {
    return res.status(403).json({
      message: "Only users can update user posts",
    });
  }

  const { title, description } = req.body;

  const post = await postModel.findOne({
    _id: req.params.id,
    author: req.user.id,
  });

  if (!post) {
    return res.status(403).json({
      message: "You can only update your own posts",
    });
  }

  // Update text fields if provided
  if (title) {
    post.title = title;
  }

  if (description) {
    post.description = description;
  }

  // Update image if a new image was uploaded
  const imageFile = req.files?.image?.[0];

  if (imageFile) {
    const imageResult = await uploadFile(
      imageFile.buffer.toString("base64")
    );

    post.image = imageResult.url;
  }

  await post.save();

  res.status(200).json({
    message: "Post updated successfully",
    post: {
      id: post._id,
      image: post.image,
      title: post.title,
      description: post.description,
      author: post.author,
    },
  });
}

async function deletePost(req, res) {
  const post = await postModel.findOneAndDelete({
    _id: req.params.id,
    author: req.user.id,
  });

  if (!post) {
    return res.status(403).json({
      message: "You can only delete your own posts",
    });
  }

  res.status(200).json({
    message: "Post deleted successfully",
  });
}

module.exports = { createPost2 , getAllPosts, updatePost,deletePost};
