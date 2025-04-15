const express = require("express");

const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB (Local)
mongoose
  .connect("mongodb://localhost:27017/cloudinary", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Mongoose User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  fileUrl: String,
});
const User = mongoose.model("User", userSchema);

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer Configuration (to handle file uploads in memory)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Register API with file upload
app.post("/register", upload.single("file"), async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ error: "File is required" });

    // Upload to Cloudinary
    cloudinary.uploader
      .upload_stream(
        { resource_type: "auto", folder: "uploads" },
        async (error, result) => {
          if (error) {
            console.error("Cloudinary Error:", error);
            return res.status(500).json({ error: "Upload failed" });
          }

          // Save to MongoDB
          const newUser = new User({
            name,
            email,
            password, // Consider hashing this!
            fileUrl: result.secure_url,
          });

          await newUser.save();

          res.json({
            message: "User registered successfully!",
            user: { name, email },
            file_url: result.secure_url,
          });
        }
      )
      .end(file.buffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong!" });
  }
});

// Get All Users (Optional)
app.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password"); // Hide password
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
