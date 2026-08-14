import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="brand">
          <div className="brand-icon">₹</div>

          <h1>PaisaLekha</h1>

          <p>
            Take control of your money.
          </p>
        </div>

        <div className="auth-tabs">

          <button
            className={showLogin ? "tab active" : "tab"}
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>

          <button
            className={!showLogin ? "tab active" : "tab"}
            onClick={() => setShowLogin(false)}
          >
            Register
          </button>

        </div>

        {showLogin ? <Login /> : <Register />}

      </div>

    </div>
  );
}

export default App;