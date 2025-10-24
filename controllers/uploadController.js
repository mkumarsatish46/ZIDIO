const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const streamifier = require('streamifier');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer();

exports.uploadImage = [
  upload.single('image'),
  async (req, res) => {
    try {
      if (!req.file) return res.status(400).json({ message: 'No image file provided' });
      const stream = streamifier.createReadStream(req.file.buffer);
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream({ folder: 'blogs' }, (error, result) => {
          if (error) reject(error);
          else resolve(result);
        });
        stream.pipe(uploadStream);
      });
      res.json({ url: result.secure_url });
    } catch (err) {
      console.log('Cloudinary upload error:', err);
      res.status(500).json({ message: 'Image upload failed', error: err.message });
    }
  }
];
