import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const loginData = {
      username,
      password
    };

    try {
      const response = await axios.post(
        "http://localhost:8080/user/login",
        loginData
      );

      console.log("Login successful");
      console.log("JWT:", response.data);

    } catch (error) {
      console.log("Login failed");
      console.log(error);
    }
  };

  return (
  <div className="auth-page">

    <div className="auth-card">

      <div className="brand">
        <div className="brand-icon">₹</div>

        <h1>PaisaLekha</h1>

        <p>Take control of your money.</p>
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

        <button onClick={handleLogin}>
          Login
        </button>
            <p className="auth-switch">
            Don't have an account? <Link to="/register">Register</Link>
            </p>
      </div>

    </div>

  </div>
);
}

export default Login;