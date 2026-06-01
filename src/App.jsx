import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div>
      <h1>PaisaLekha 💸</h1>

      <h2>Login</h2>

      <input
  type="email"
  placeholder="Enter Email"
  value={email}
  onChange={(event) => setEmail(event.target.value)}
/>
      <br />

      <br />

     <input
  type="password"
  placeholder="Enter Password"
  value={password}
  onChange={(event) =>
    setPassword(event.target.value)
  }
/>
      <br />
      <br />

      <button>Login</button>

      <p>Email: {email}</p>
<p>Password: {password}</p>
<p>Character Count: {password.length}</p>
    </div>
  );
}

export default App;