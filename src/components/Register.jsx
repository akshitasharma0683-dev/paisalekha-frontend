import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../css/auth.css";
import logo from "../assets/paisalekha-logo.svg";
function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const registerData = {
      username,
      email,
      password
    };

    try {
      const response = await axios.post(
        "http://localhost:8080/user/register",
        registerData
      );

      console.log("Registration successful");
      console.log(response.data);

    } catch (error) {
      console.log("Registration failed");
      console.log(error);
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

        <h2>Create account</h2>

        <p className="form-subtitle">
          Start managing your finances today
        </p>

        <label>Username</label>

        <input
          type="text"
          placeholder="Choose a username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button onClick={handleRegister}>
          Create Account
        </button>
          <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

    </div>

  </div>
);
}

export default Register;