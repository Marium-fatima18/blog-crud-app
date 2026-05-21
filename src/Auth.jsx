// src/Auth.jsx
// Both Login and Sign Up are available at the same time — no toggling

import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, googleProvider, githubProvider } from "./firebase";

function Auth() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage]   = useState({ text: "", type: "" }); // type: "success" | "error"

  const showMsg = (text, type = "error") => setMessage({ text, type });

  // Validate fields before any action
  const validate = () => {
    if (!email || !password) { showMsg("Please enter email and password."); return false; }
    if (password.length < 6)  { showMsg("Password must be at least 6 characters."); return false; }
    return true;
  };

  // ── SIGN UP ────────────────────────────────────────────
  const handleSignup = async () => {
    if (!validate()) return;
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      showMsg("Account created! You are now logged in.", "success");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") showMsg("This email is already registered. Try logging in.");
      else if (err.code === "auth/invalid-email")   showMsg("Please enter a valid email address.");
      else showMsg("Sign up failed. Please try again.");
    }
  };

  // ── LOGIN ──────────────────────────────────────────────
  const handleLogin = async () => {
    if (!validate()) return;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      showMsg("Login successful!", "success");
    } catch (err) {
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential")
        showMsg("Incorrect email or password.");
      else if (err.code === "auth/invalid-email")
        showMsg("Please enter a valid email address.");
      else
        showMsg("Login failed. Please try again.");
    }
  };

  // ── GOOGLE LOGIN ───────────────────────────────────────
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      showMsg("Google login successful!", "success");
    } catch (err) {
      showMsg("Google login failed. Please try again.");
    }
  };

  // ── GITHUB LOGIN ───────────────────────────────────────
  const handleGithubLogin = async () => {
    try {
      await signInWithPopup(auth, githubProvider);
      showMsg("GitHub login successful!", "success");
    } catch (err) {
      if (err.code === "auth/account-exists-with-different-credential")
        showMsg("An account already exists with this email using a different sign-in method.");
      else
        showMsg("GitHub login failed. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-header">
          <h1 className="auth-brand">✍️ BlogSpace</h1>
          <p className="auth-tagline">Your personal blogging platform</p>
        </div>

        {/* Email + Password fields — shared for both Login and Signup */}
        <div className="auth-form">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />

          {/* Both buttons visible at once */}
          <div className="auth-buttons">
            <button onClick={handleLogin}  className="login-btn">Login</button>
            <button onClick={handleSignup} className="signup-btn">Sign Up</button>
          </div>
        </div>

        {/* Divider */}
        <div className="divider"><span>or continue with</span></div>

        {/* Social login buttons */}
        <div className="social-buttons">
          <button onClick={handleGoogleLogin} className="google-btn">
            <span className="social-icon">G</span> Google
          </button>
          <button onClick={handleGithubLogin} className="github-btn">
            <span className="social-icon">
              {/* GitHub SVG icon */}
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
                  0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
                  -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66
                  .07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15
                  -.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27
                  .68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12
                  .51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48
                  0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
              </svg>
            </span> GitHub
          </button>
        </div>

        {/* Feedback message */}
        {message.text && (
          <p className={`auth-message ${message.type === "success" ? "msg-success" : "msg-error"}`}>
            {message.text}
          </p>
        )}

      </div>
    </div>
  );
}

export default Auth;