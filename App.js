import React, { useState } from "react";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    const correctUser = "satya";
    const correctPass = "123";

    if (username === correctUser && password === correctPass) {
      setMessage("Welcome " + username);
    } else {
      setMessage("User / Password is wrong, Try Again");
    }
  };

  return (
    <div>
      <h2>Login Page</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <button onClick={handleLogin}>Login</button>

      <h3>{message}</h3>
    </div>
  );
}

export default LoginPage;
