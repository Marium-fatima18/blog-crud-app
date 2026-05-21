// src/pages/CreateBlog.jsx
// CREATE — form to add a new blog post to Firestore

import { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function CreateBlog() {
  const [title, setTitle]           = useState("");
  const [description, setDesc]      = useState("");
  const [author, setAuthor]         = useState("");
  const [error, setError]           = useState("");
  const [success, setSuccess]       = useState("");
  const [loading, setLoading]       = useState(false);
  const [currentUser, setUser]      = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      // Auto-fill author from email username
      if (u) setAuthor(u.displayName || u.email.split("@")[0]);
    });
    return () => unsub();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title.trim() || !description.trim() || !author.trim()) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "blogs"), {
        title:       title.trim(),
        description: description.trim(),
        author:      author.trim(),
        authorEmail: currentUser?.email || "",
        createdAt:   serverTimestamp(),
      });
      setSuccess("Post published! Redirecting...");
      setTimeout(() => navigate("/Blog"), 1500);
    } catch (err) {
      console.error(err);
      setError("Failed to publish. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h2 className="form-title">✍️ Write a New Post</h2>

        {error   && <p className="alert alert-error">{error}</p>}
        {success && <p className="alert alert-success">{success}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              placeholder="Give your post a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Author Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea
              rows={8}
              placeholder="Write your post content here..."
              value={description}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/Blog")}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Publishing..." : "Publish Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateBlog;