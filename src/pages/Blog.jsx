// src/pages/Blog.jsx
import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { collection, onSnapshot, deleteDoc, doc, orderBy, query } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Blog() {
  const [blogs, setBlogs]       = useState([]);
  const [search, setSearch]     = useState("");
  const [error, setError]       = useState("");
  const navigate = useNavigate();

  // Get current user directly from auth — no useEffect needed, no race condition
  // auth.currentUser is always up to date synchronously after login
  const currentUser = auth.currentUser;

  // READ — single useEffect, real-time listener, blogs persist across re-logins
  // onSnapshot keeps Firestore data in memory — no re-fetch on login
  useEffect(() => {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setBlogs(data);
    }, (err) => {
      console.error(err);
      setError("Failed to load blogs. Please refresh.");
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await deleteDoc(doc(db, "blogs", id));
    } catch (err) {
      setError("Could not delete post. Try again.");
    }
  };

  const formatDate = (ts) => {
    if (!ts) return "";
    return ts.toDate().toLocaleDateString("en-US", {
      year: "numeric", month: "short", day: "numeric"
    });
  };

  const filtered = blogs.filter((b) => {
    const q = search.toLowerCase();
    return b.title?.toLowerCase().includes(q) || b.author?.toLowerCase().includes(q);
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">All Blog Posts</h2>
        <button className="btn btn-primary" onClick={() => navigate("/Create")}>
          + New Post
        </button>
      </div>

      <input
        className="search-input"
        type="text"
        placeholder="🔍  Search by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <p className="alert alert-error">{error}</p>}

      {/* No loading screen — blogs appear as they stream in from Firestore */}
      {filtered.length === 0 ? (
        <p className="status-msg">
          {search ? "No posts match your search." : "No posts yet. Be the first!"}
        </p>
      ) : (
        <div className="blog-grid">
          {filtered.map((blog) => (
            <div key={blog.id} className="blog-card">
              <div className="blog-card-body">
                <h3 className="blog-card-title">{blog.title}</h3>
                <p className="blog-card-desc">
                  {blog.description?.length > 150
                    ? blog.description.slice(0, 150) + "..."
                    : blog.description}
                </p>
              </div>
              <div className="blog-card-footer">
                <div className="blog-meta">
                  <span className="author-tag">✍️ {blog.author}</span>
                  <span className="date-tag">📅 {formatDate(blog.createdAt)}</span>
                </div>
                {currentUser && currentUser.email === blog.authorEmail && (
                  <div className="card-actions">
                    <button className="btn btn-edit" onClick={() => navigate(`/Edit/${blog.id}`)}>
                      Edit
                    </button>
                    <button className="btn btn-delete" onClick={() => handleDelete(blog.id)}>
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Blog;