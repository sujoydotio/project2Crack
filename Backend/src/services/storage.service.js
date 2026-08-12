const ImageKit = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(file) {
  const response = await client.files.upload({
    fileName: "music_" + Date.now(),
    folder: "my-complete-backend2",
    file:file,
  });
  return response
}

module.exports = {uploadFile}

