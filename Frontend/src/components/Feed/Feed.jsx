import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Feed.css";
import delete_icon from "../assets/delete.svg";
import edit_icon from "../assets/edit.svg";
import axios from "axios";

const Feed = () => {
  const [post, setPost] = useState("User Posts");

  const navigate = useNavigate();

  // User posts
  const [posts, setPosts] = useState([]);

  // Artist posts
  const [musicPosts, setMusicPosts] = useState([]);

  // =========================
  // USER EDIT STATES
  // =========================
  const [editingPost, setEditingPost] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImage, setEditImage] = useState(null);

  // =========================
  // MUSIC EDIT STATES
  // =========================
  const [editingMusic, setEditingMusic] = useState(null);
  const [editMusicTitle, setEditMusicTitle] = useState("");
  const [editMusicImage, setEditMusicImage] = useState(null);
  const [editMusicFile, setEditMusicFile] = useState(null);

  // =========================
  // GET USER POSTS
  // =========================
  const getPosts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/post/userGetPost",
        {
          withCredentials: true,
        }
      );

      console.log("User posts:", res.data);
      setPosts(res.data.posts);
    } catch (error) {
      console.log(
        "Error fetching user posts:",
        error.response?.data || error.message
      );
    }
  };

  // =========================
  // GET ARTIST POSTS
  // =========================
  const getMusicPosts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/music/get-music",
        {
          withCredentials: true,
        }
      );

      console.log("Artist posts:", res.data);
      setMusicPosts(res.data.music);
    } catch (error) {
      console.log(
        "Error fetching artist posts:",
        error.response?.data || error.message
      );
    }
  };

  // =========================
  // EDIT USER POST
  // =========================
  const handleEditUserPost = async (id) => {
    const formData = new FormData();

    formData.append("title", editTitle);
    formData.append("description", editDescription);

    if (editImage) {
      formData.append("image", editImage);
    }

    try {
      const res = await axios.put(
        `http://localhost:3000/api/post/update/${id}`,
        formData,
        {
          withCredentials: true,
        }
      );

      console.log("Updated user post:", res.data);

      alert("Post updated successfully!");

      setEditingPost(null);
      setEditTitle("");
      setEditDescription("");
      setEditImage(null);

      getPosts();
    } catch (error) {
      console.log(
        "Update post error:",
        error.response?.data || error.message
      );

      if (error.response?.status === 403) {
        alert("You can only update your own post!");
      } else {
        alert(
          error.response?.data?.message ||
            "Something went wrong while updating the post."
        );
      }
    }
  };

  // =========================
  // EDIT ARTIST MUSIC
  // =========================
  const handleEditMusic = async (id) => {
    const formData = new FormData();

    formData.append("title", editMusicTitle);

    // Add new image only if selected
    if (editMusicImage) {
      formData.append("image", editMusicImage);
    }

    // Add new music only if selected
    if (editMusicFile) {
      formData.append("music", editMusicFile);
    }

    try {
      const res = await axios.put(
        `http://localhost:3000/api/music/update-music/${id}`,
        formData,
        {
          withCredentials: true,
        }
      );

      console.log("Updated music:", res.data);

      alert("Music updated successfully!");

      // Close edit form
      setEditingMusic(null);

      // Clear states
      setEditMusicTitle("");
      setEditMusicImage(null);
      setEditMusicFile(null);

      // Refresh artist posts
      getMusicPosts();
    } catch (error) {
      console.log(
        "Update music error:",
        error.response?.data || error.message
      );

      if (error.response?.status === 403) {
        alert("You can only update your own music!");
      } else {
        alert(
          error.response?.data?.message ||
            "Something went wrong while updating the music."
        );
      }
    }
  };

  // =========================
  // DELETE USER POST
  // =========================
  const handleDeleteUserPost = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:3000/api/post/delete/${id}`,
        {
          withCredentials: true,
        }
      );

      setPosts((prevPosts) =>
        prevPosts.filter((item) => item._id !== id)
      );

      alert("Post deleted successfully!");
    } catch (error) {
      console.log(
        "Delete user post error:",
        error.response?.data || error.message
      );

      if (error.response?.status === 403) {
        alert("You can only delete your own post!");
      } else {
        alert(
          error.response?.data?.message ||
            "Something went wrong while deleting the post."
        );
      }
    }
  };

  // =========================
  // DELETE ARTIST MUSIC
  // =========================
  const handleDeleteMusic = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this music?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:3000/api/music/delete-music/${id}`,
        {
          withCredentials: true,
        }
      );

      setMusicPosts((prevMusicPosts) =>
        prevMusicPosts.filter((item) => item._id !== id)
      );

      alert("Music deleted successfully!");
    } catch (error) {
      console.log(
        "Delete music error:",
        error.response?.data || error.message
      );

      if (error.response?.status === 403) {
        alert("You can only delete your own music!");
      } else {
        alert(
          error.response?.data?.message ||
            "Something went wrong while deleting the music."
        );
      }
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/logout",
        {},
        {
          withCredentials: true,
        }
      );

      console.log("Logout:", res.data);

      alert("Logged out successfully!");

       navigate("/");
    } catch (error) {
      console.log(
        "Logout error:",
        error.response?.data || error.message
      );
    }
  };

  // =========================
  // GET POSTS WHEN PAGE LOADS
  // =========================
  useEffect(() => {
    getPosts();
    getMusicPosts();
  }, []);

  return (
    <div>

      {/* =========================
          BUTTONS
      ========================= */}
      <div className="btn">

        <button
          type="button"
          className={
            post === "Artist Posts"
              ? "submit gray"
              : "submit"
          }
          onClick={() => setPost("User Posts")}
        >
          User Posts
        </button>

        <button
          type="button"
          className={
            post === "User Posts"
              ? "submit gray"
              : "submit"
          }
          onClick={() => setPost("Artist Posts")}
        >
          Artist Posts
        </button>

      </div>

      {/* =========================
          LOGOUT
      ========================= */}
      <div className="logout">

        <button
          type="button"
          className="submit"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

      {/* =========================
          HEADING
      ========================= */}
      <div className="text heading">
        {post}
      </div>

      <div className="card">

        {/* ==================================================
            USER POSTS
        ================================================== */}

        {post === "User Posts" && (
          <>
            {posts.length === 0 ? (
              <p>No user posts available.<br/>Please Login first</p>
            ) : (
              posts.map((item) => (
                <div
                  className="imagePost"
                  key={item._id}
                >

                  <div className="image">
                    <img
                      src={item.image}
                      alt={item.title}
                    />
                  </div>

                  <div className="title1">
                    {item.title}
                  </div>

                  <div className="description">
                    {item.description}
                  </div>

                  <div className="icons">

                    {/* EDIT USER POST */}
                    <img
                      src={edit_icon}
                      alt="Edit"
                      onClick={() => {
                        setEditingPost(item);
                        setEditTitle(item.title);
                        setEditDescription(item.description);
                        setEditImage(null);
                      }}
                    />

                    {/* DELETE USER POST */}
                    <img
                      src={delete_icon}
                      alt="Delete"
                      onClick={() =>
                        handleDeleteUserPost(item._id)
                      }
                    />

                  </div>

                  {/* USER EDIT FORM */}
                  {editingPost?._id === item._id && (
                    <div className="editForm">

                      <h3>Edit Post</h3>

                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) =>
                          setEditTitle(e.target.value)
                        }
                        placeholder="Title"
                      />

                      <textarea
                        value={editDescription}
                        onChange={(e) =>
                          setEditDescription(e.target.value)
                        }
                        placeholder="Description"
                      />

                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setEditImage(e.target.files[0])
                        }
                      />

                      <button
                        type="button"
                        onClick={() =>
                          handleEditUserPost(item._id)
                        }
                      >
                        Update
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingPost(null);
                          setEditTitle("");
                          setEditDescription("");
                          setEditImage(null);
                        }}
                      >
                        Cancel
                      </button>

                    </div>
                  )}

                </div>
              ))
            )}
          </>
        )}

        {/* ==================================================
            ARTIST POSTS
        ================================================== */}

        {post === "Artist Posts" && (
          <>
            {musicPosts.length === 0 ? (
              <p>No artist posts available.<br/>Please Login first</p>
            ) : (
              musicPosts.map((item) => (
                <div
                  className="musicPost"
                  key={item._id}
                >

                  {/* Music Image */}
                  <div className="image">
                    <img
                      src={item.image}
                      alt={item.title}
                    />
                  </div>

                  {/* Music Player */}
                  <div className="music">

                    <audio
                      controls
                      src={item.uri}
                    >
                      Your browser does not support audio.
                    </audio>

                  </div>

                  {/* Music Title */}
                  <div className="title2">
                    {item.title}
                  </div>

                  {/* EDIT + DELETE */}
                  <div className="icons">

                    {/* EDIT MUSIC */}
                    <img
                      src={edit_icon}
                      alt="Edit"
                      onClick={() => {
                        setEditingMusic(item);
                        setEditMusicTitle(item.title);
                        setEditMusicImage(null);
                        setEditMusicFile(null);
                      }}
                    />

                    {/* DELETE MUSIC */}
                    <img
                      src={delete_icon}
                      alt="Delete"
                      onClick={() =>
                        handleDeleteMusic(item._id)
                      }
                    />

                  </div>

                  {/* =========================
                      MUSIC EDIT FORM
                  ========================= */}

                  {editingMusic?._id === item._id && (
                    <div className="editForm">

                      <h3>Edit Music</h3>

                      {/* Title */}

                      <label>
                        Change Image:
                      </label>

                      <input
                        type="text"
                        value={editMusicTitle}
                        onChange={(e) =>
                          setEditMusicTitle(e.target.value)
                        }
                        placeholder="Music Title"
                      />

                      {/* New Image */}
                      <label>
                       Image:
                      </label>

                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setEditMusicImage(
                            e.target.files[0]
                          )
                        }
                      />

                      {/* New Music */}
                      <label>
                         Music:
                      </label>

                      <input
                        type="file"
                        accept="audio/*"
                        onChange={(e) =>
                          setEditMusicFile(
                            e.target.files[0]
                          )
                        }
                      />

                      {/* UPDATE */}
                      <button
                        type="button"
                        onClick={() =>
                          handleEditMusic(item._id)
                        }
                      >
                        Update
                      </button>

                      {/* CANCEL */}
                      <button
                        type="button"
                        onClick={() => {
                          setEditingMusic(null);
                          setEditMusicTitle("");
                          setEditMusicImage(null);
                          setEditMusicFile(null);
                        }}
                      >
                        Cancel
                      </button>

                    </div>
                  )}

                </div>
              ))
            )}
          </>
        )}

      </div>

    </div>
  );
};

export default Feed;

