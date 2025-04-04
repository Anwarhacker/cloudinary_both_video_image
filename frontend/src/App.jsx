import { useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    file: null,
  });

  const [preview, setPreview] = useState(null); // local preview
  const [message, setMessage] = useState("");
  const [uploadedFileUrl, setUploadedFileUrl] = useState(null); // Cloudinary file
  const [userData, setUserData] = useState(null); // store user details

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("password", formData.password);
    formDataToSend.append("file", formData.file);

    try {
      const response = await axios.post(
        "http://localhost:5000/register",
        formDataToSend,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setMessage(response.data.message);
      setUploadedFileUrl(response.data.file_url); // ✅ Cloudinary file URL
      setUserData(response.data.user); // ✅ User info
    } catch (error) {
      setMessage("Error: " + (error.response?.data?.error || error.message));
    }
  };

  // Helper to check file type
  const isVideo = (url) => {
    return url?.match(/\.(mp4|webm|ogg)$/i);
  };

  return (
    <div
      className="container"
      style={{ textAlign: "center", marginTop: "2rem" }}
    >
      <h2>Register & Upload File</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFileChange}
          required
        />
        <br />

        {preview && (
          <>
            <p>Preview:</p>
            <img
              src={preview}
              alt="Preview"
              width="200"
              style={{ marginTop: "10px", borderRadius: "8px" }}
            />
          </>
        )}

        <br />
        <button type="submit" style={{ marginTop: "10px" }}>
          Register & Upload
        </button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* Display uploaded file from Cloudinary */}
      {uploadedFileUrl && (
        <div style={{ marginTop: "2rem" }}>
          <h3>Profile Preview</h3>
          <p>
            <strong>Name:</strong> {userData?.name}
          </p>
          <p>
            <strong>Email:</strong> {userData?.email}
          </p>

          {isVideo(uploadedFileUrl) ? (
            <video width="300" controls>
              <source src={uploadedFileUrl} />
              Your browser does not support video.
            </video>
          ) : (
            <img
              src={uploadedFileUrl}
              alt="Uploaded"
              width="200"
              style={{ borderRadius: "50%", marginTop: "10px" }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
