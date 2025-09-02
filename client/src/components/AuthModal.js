import React, { useState } from "react";
import axios from "axios";
import "./Tablet.css";

const AuthModal = ({ isOpen, onClose, mode }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isOpen) return null;

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const endpoint = mode === "signup" ? "/api/signup" : "/api/login";
    const payload =
      mode === "signup"
        ? { username, email, password }
        : { emailOrUsername: username, password };

    const res = await axios.post(endpoint, payload);

    if (mode === "signup") {
      alert("Registered successfully ✅");
    } else {
      alert("Login successful ✅");
    }

    onClose();
  } catch (error) {
    alert(error.response?.data?.msg || "Server error");
  }
};


  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>
        <h2>{mode === "signup" ? "Sign Up" : "Login"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder={mode === "signup" ? "Username" : "Username or Email"}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          {mode === "signup" && (
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          )}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn yellow">
            {mode === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
