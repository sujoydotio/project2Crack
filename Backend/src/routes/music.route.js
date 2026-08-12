const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const musicController = require("../controllers/music.controller");
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express.Router();

// POST: api/music/upload
router.post("/upload",authMiddleware.authArtist,upload.fields([
    { name: "image", maxCount: 1 },
    { name: "music", maxCount: 1 },
  ]),
  musicController.createPost,
);

// GET: api/music/get-music
router.get("/get-music",authMiddleware.authUser, musicController.getPost);

// PUT: api/music/update-music/:id
router.put("/update-music/:id",upload.fields([
    { name: "image", maxCount: 1 },
    { name: "music", maxCount: 1 },
  ]),authMiddleware.authArtist,musicController.updateMusic)

router.delete("/delete-music/:id",authMiddleware.authArtist,musicController.deleteMusic)  

module.exports = router;
