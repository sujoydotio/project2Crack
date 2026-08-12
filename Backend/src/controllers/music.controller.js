const musicModel = require("../models/music.model");
const { uploadFile } = require("../services/storage.service");
const jwt = require("jsonwebtoken");

async function createPost(req, res) {
  const { title } = req.body;

  const imageFile = req.files.image?.[0];
  const musicFile = req.files.music?.[0];

  if (!imageFile || !musicFile) {
    return res.status(400).json({
      message: "Image and music files are required",
    });
  }

  // Upload image
  const imageResult = await uploadFile(imageFile.buffer.toString("base64"));

  // Upload music
  const musicResult = await uploadFile(musicFile.buffer.toString("base64"));

  const music = await musicModel.create({
    image: imageResult.url,
    uri: musicResult.url,
    title,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "Music created successfully",
    music: {
      id: music._id,
      uri: music.uri,
      title: music.title,
      artist: music.artist,
    },
  });
}

async function getPost(req, res) {
  const music = await musicModel.find();
  res.status(200).json({
    message: "Musics fetched successfully",
    music: music,
  });
}

async function updateMusic(req,res) {

//Only artist can update posts
if (req.user.role !== "artist") {
  return res.status(403).json({
    message: "Only artists can update music",
  });
}

  const{title} = req.body

  const post = await musicModel.findOne({
     _id: req.params.id,
     artist: req.user.id
  })

  
  if (!post) {
    return res.status(403).json({
      message: "You can only update your own posts",
    });
  }

  // update the title 
  if(title){
    post.title = title
  }


//  update the image
  const imageFile = req.files.image?.[0]

  if(imageFile){
  const imageResult = await uploadFile(imageFile.buffer.toString("base64"))
  
  post.image = imageResult.url
  }

  // update the music
  const musicFile = req.files.music?.[0]

  if(musicFile){
  const musicResult = await uploadFile(musicFile.buffer.toString("base64"))
  
  post.uri = musicResult.url
  }

 await post.save();

  res.status(200).json({
    message: "Post updated successfully",
    post: {
      id: post._id,
      image: post.image,
      uri: post.uri,
      title: post.title,
      artist:post.artist
    },
  });

  
}

async function deleteMusic(req,res) {
  const post =  await musicModel.findOneAndDelete({
    _id: req.params.id,
    artist: req.user.id
  })

  if (!post) {
    return res.status(403).json({
      message: "You can only delete your own posts",
    });
  }

  res.status(200).json({
    message: "Post deleted successfully",
  });
  
}

module.exports = { createPost, getPost ,updateMusic,deleteMusic};
