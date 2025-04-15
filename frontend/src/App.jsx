import { useState, useEffect } from "react";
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
  const [allUsers, setAllUsers] = useState([]);

  // Add this new useEffect to fetch all users when component mounts
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://localhost:5000/users");
        setAllUsers(response.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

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
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Register & Upload File</h2>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFileChange}
          required
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {preview && (
          <div className="mt-4">
            <p className="text-gray-600 mb-2">Preview:</p>
            <img
              src={preview}
              alt="Preview"
              className="w-48 h-48 object-cover rounded-lg mx-auto"
            />
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-200"
        >
          Register & Upload
        </button>
      </form>

      {message && <p className="text-green-600 mt-4">{message}</p>}

      {uploadedFileUrl && (
        <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold mb-4">Profile Preview</h3>
          <p className="mb-2">
            <strong>Name:</strong> {userData?.name}
          </p>
          <p className="mb-4">
            <strong>Email:</strong> {userData?.email}
          </p>

          {isVideo(uploadedFileUrl) ? (
            <video controls className="w-full max-w-md mx-auto rounded-lg">
              <source src={uploadedFileUrl} />
              Your browser does not support video.
            </video>
          ) : (
            <img
              src={uploadedFileUrl}
              alt="Uploaded"
              className="w-48 h-48 object-cover rounded-full mx-auto"
            />
          )}
        </div>
      )}

      <div className="mt-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">All Uploaded Media</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allUsers.map((user) => (
            <div key={user._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">{user.name}</h3>
                <p className="text-gray-600 mb-4">{user.email}</p>
                {isVideo(user.fileUrl) ? (
                  <video controls className="w-full rounded-lg">
                    <source src={user.fileUrl} />
                    Your browser does not support video.
                  </video>
                ) : (
                  <img
                    src={user.fileUrl}
                    alt={`Uploaded by ${user.name}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                )}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 break-all">
                    <strong>URL:</strong> {user.fileUrl}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
