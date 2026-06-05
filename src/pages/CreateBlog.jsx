// src/pages/CreateBlog.jsx
import { useState, useEffect } from "react";
import { db, auth, storage } from "../../Firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function CreateBlog() {
  const [title, setTitle]               = useState("");
  const [description, setDesc]          = useState("");
  const [author, setAuthor]             = useState("");
  const [error, setError]               = useState("");
  const [saving, setSaving]             = useState(false);
  const [currentUser, setUser]          = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) setAuthor(u.displayName || u.email.split("@")[0]);
    });
    return () => unsub();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setSelectedFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !description.trim() || !author.trim()) {
      setError("All fields are required.");
      return;
    }

    setSaving(true);
    try {
      let attachment = null;
      if (selectedFile) {
        const storagePath = `blog_files/${Date.now()}_${selectedFile.name}`;
        const storageRef  = ref(storage, storagePath);
        await uploadBytes(storageRef, selectedFile);
        const fileURL = await getDownloadURL(storageRef);
        attachment = { fileURL, fileName: selectedFile.name, storagePath };
      }

      await addDoc(collection(db, "blogs"), {
        title:       title.trim(),
        description: description.trim(),
        author:      author.trim(),
        authorEmail: currentUser?.email || "",
        createdAt:   serverTimestamp(),
        ...(attachment && { attachment }),
      });

      // Go straight to Blog page — no success message delay
      navigate("/Blog");
    } catch (err) {
      console.error(err);
      setError("Failed to publish. Please try again.");
      setSaving(false);
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h2 className="form-title">✍️ Write a New Post</h2>

        {error && <p className="alert alert-error">{error}</p>}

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

          <div className="form-group">
            <label>Attach File (optional)</label>
            <input type="file" onChange={handleFileChange} />
            {selectedFile && (
              <p style={{ marginTop: "6px", color: "#2a7f62", fontSize: "13px" }}>
                📎 {selectedFile.name}
              </p>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/Blog")}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Publishing..." : "Publish Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateBlog;