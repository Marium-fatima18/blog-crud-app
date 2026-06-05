// src/pages/EditBlog.jsx
import { useState, useEffect } from "react";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle]       = useState("");
  const [description, setDesc]  = useState("");
  const [author, setAuthor]     = useState("");
  const [error, setError]       = useState("");
  const [saving, setSaving]     = useState(false);
  const [notFound, setNotFound] = useState(false);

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
          setNotFound(true);
        }
      } catch (err) {
        setError("Failed to load blog post.");
      }
    };
    fetchBlog();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !description.trim() || !author.trim()) {
      setError("All fields are required.");
      return;
    }

    setSaving(true);
    try {
      await updateDoc(doc(db, "blogs", id), {
        title:       title.trim(),
        description: description.trim(),
        author:      author.trim(),
      });
      // Go straight to Blog page — no success message delay
      navigate("/Blog");
    } catch (err) {
      setError("Failed to update. Please try again.");
      setSaving(false);
    }
  };

  if (notFound) return (
    <div className="page-container">
      <p className="alert alert-error">Blog post not found.</p>
      <button className="btn btn-secondary" onClick={() => navigate("/Blog")}>← Back</button>
    </div>
  );

  return (
    <div className="page-container">
      <div className="form-card">
        <h2 className="form-title">✏️ Edit Post</h2>

        {error && <p className="alert alert-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Author Name</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea
              rows={8}
              value={description}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/Blog")}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditBlog;