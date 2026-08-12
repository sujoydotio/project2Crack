
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import React from "react";
import "./createpostuser.css";
import axios from "axios";

const Createpostuser = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const formData = new FormData(e.target);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/api/post/userPost",
        formData,
        {
          withCredentials: true,
        }
      );

      console.log(res.data);

      // Navigate to feed after successful upload
      navigate("/feed");

    } catch (error) {
      console.log(
        "Post creation error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Something went wrong while creating the post."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="create-post-section">

      <form className="form box" onSubmit={handleSubmit}>

        {/* Heading inside the box */}
        <h1 className="create-post-heading">
          Create Post
        </h1>

        {/* Image */}
        <div className="imageFile">
          Select Image:

          <input
            type="file"
            name="image"
            accept="image/*"
            required
            disabled={loading}
          />
        </div>

        {/* Title */}
        <div className="textFile1">
          Write Title:

          <input
            type="text"
            name="title"
            placeholder="Write Title"
            required
            disabled={loading}
          />
        </div>

        {/* Description */}
        <div className="textFile2">
          Description:

          <input
            type="text"
            name="description"
            placeholder="Write Description"
            required
            disabled={loading}
          />
        </div>

        {/* Upload message */}
        {loading && (
          <p className="upload-message">
            Your post is being uploaded. This may take a few seconds.
            Please don't close or refresh the page.
          </p>
        )}

        {/* Submit button */}
        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Post"}
        </button>

      </form>

    </section>
  );
};

export default Createpostuser;

