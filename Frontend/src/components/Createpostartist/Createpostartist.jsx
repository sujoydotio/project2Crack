
import React, { useState } from "react";
import "./Createpostartist.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Createpostartist = () => {
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const formData = new FormData(e.target);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/api/music/upload",
        formData,
        {
          withCredentials: true,
        }
      );

      console.log("Music uploaded successfully:", res.data);

      e.target.reset();

      navigate("/feed");
    } catch (error) {
      console.log(
        "Music upload error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Something went wrong while uploading the music."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post-page">

      <form className="form" onSubmit={handleSubmit}>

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

        {/* Music */}
        <div className="musicFile">
          Select Music:

          <input
            type="file"
            name="music"
            accept="audio/*"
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

        {/* Upload message */}
        {loading && (
          <p className="upload-message">
            Uploading your music... This may take a few seconds.
            Please don't close or refresh the page.
          </p>
        )}

        {/* Submit */}
        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Post"}
        </button>

      </form>

    </div>
  );
};

export default Createpostartist;

