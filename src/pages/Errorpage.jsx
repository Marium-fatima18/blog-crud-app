// src/pages/Errorpage.jsx
import { useNavigate } from "react-router-dom";

function Errorpage() {
  const navigate = useNavigate();
  return (
    <div className="page-container" style={{ textAlign: "center", paddingTop: "80px" }}>
      <h1 style={{ fontSize: "72px", marginBottom: "8px" }}>404</h1>
      <p style={{ color: "#777", marginBottom: "24px" }}>Oops! Page not found.</p>
      <button className="btn btn-primary" onClick={() => navigate("/")}>
        Go Home
      </button>
    </div>
  );
}

export default Errorpage;