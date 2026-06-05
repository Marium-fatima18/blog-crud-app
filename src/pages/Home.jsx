// src/pages/Home.jsx
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { useEffect, useState } from "react";


function Home() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  return (
    <div className="page-container">
      <div className="home-hero">
        <h1 className="home-title">Welcome to BlogSpace 👋</h1>
        <p className="home-subtitle">
          {user ? `Logged in as ${user.email}` : ""}
        </p>
        <p className="home-desc">
          Read, write, and manage your blog posts — all in one place.
        </p>
        <div className="home-actions">
          <button className="btn btn-primary" onClick={() => navigate("/Blog")}>
            Browse Blogs
          </button>
          <button className="btn btn-outline" onClick={() => navigate("/Create")}>
            + Write a Post
          </button>
        </div>
      </div> 
      
   
    </div>

  );
}

export default Home;