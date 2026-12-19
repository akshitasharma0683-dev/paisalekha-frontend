
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../css/auth.css";
import logo from "../assets/paisalekha-logo.svg";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8080/user/login",
        { username, password }
      );

      // Inspect the response structure if needed
      console.log("Login response:", response.data);

      // Adjust this key after confirming your backend response
      const token = response.data.token || response.data.jwt;

      if (!token) {
        setError("Login succeeded, but JWT was not found in response.");
        return;
      }

      localStorage.setItem("token", token);

      navigate("./dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      setError(
        error.response?.data?.message || "Invalid username or password."
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand">
          <img
            src={logo}
            alt="PaisaLekha"
            className="auth-logo"
          />
          <p>Manage your money with confidence</p>
        </div>

        <div className="auth-form">
          <h2>Welcome back</h2>
          <p className="form-subtitle">
            Login to continue to your account
          </p>

          <label>Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button onClick={handleLogin}>Login</button>

          <p className="auth-switch">
            Do not have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
