// src/pages/Navbar.jsx
import { NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function Navbar() {

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="nav-container">
      <div className="nav-brand">✍️ BlogSpace</div>

      <ul className="nav-list">
        <li>
          <NavLink to="/" end={true} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/Blog" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Blogs
          </NavLink>
        </li>
        <li>
          <NavLink to="/Create" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Create Post
          </NavLink>
        </li>
        <li>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;