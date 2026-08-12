const express = require("express");
const postController = require("../controllers/post.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express.Router();

// POST: api/post/userPost
router.post(
  "/userPost",
  upload.fields([{ name: "image", maxCount: 1 }]),
  authMiddleware.authUser,
  postController.createPost2,
);

// GET: api/post/userGetPost
router.get("/userGetPost", authMiddleware.authUser, postController.getAllPosts);

// PUT: api/post/update/:id
router.put(
  "/update/:id",
  authMiddleware.authUser,
  upload.fields([{ name: "image", maxCount: 1 }]),
  postController.updatePost,
);

// DELETE: api/post/:id
router.delete("/delete/:id",authMiddleware.authUser,postController.deletePost)
module.exports = router;
