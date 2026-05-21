// src/pages/EditBlog.jsx
// UPDATE — loads existing blog into form, saves changes to Firestore

import { useState, useEffect } from "react";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";

function EditBlog() {
  const { id } = useParams(); // blog ID from URL /Edit/:id
  const navigate = useNavigate();

  const [title, setTitle]       = useState("");
  const [description, setDesc]  = useState("");
  const [author, setAuthor]     = useState("");
  const [error, setError]       = useState("");
  const [success, setSuccess]   = useState("");
  const [loading, setLoading]   = useState(false);
  const [fetching, setFetching] = useState(true);

  // Load blog data when page opens
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const snap = await getDoc(doc(db, "blogs", id));
        if (snap.exists()) {
          const d = snap.data();
          setTitle(d.title || "");
          setDesc(d.description || "");
          setAuthor(d.author || "");
        } else {
          setError("Blog post not found.");
        }
      } catch (err) {
        setError("Failed to load blog post.");
      }
      setFetching(false);
    };
    fetchBlog();
  }, [id]);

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
      await updateDoc(doc(db, "blogs", id), {
        title:       title.trim(),
        description: description.trim(),
        author:      author.trim(),
      });
      setSuccess("Post updated! Redirecting...");
      setTimeout(() => navigate("/Blog"), 1500);
    } catch (err) {
      setError("Failed to update. Please try again.");
    }
    setLoading(false);
  };

  if (fetching) return <p className="status-msg">Loading post...</p>;

  return (
    <div className="page-container">
      <div className="form-card">
        <h2 className="form-title">✏️ Edit Post</h2>

        {error   && <p className="alert alert-error">{error}</p>}
        {success && <p className="alert alert-success">{success}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Author Name</label>
            <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea rows={8} value={description} onChange={(e) => setDesc(e.target.value)} />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/Blog")}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditBlog;