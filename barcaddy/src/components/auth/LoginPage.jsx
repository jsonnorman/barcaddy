import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export const LoginPage = ({ setCurrentUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLoginSubmit = async (event) => {
    event.preventDefault();

    const response = await fetch("http://localhost:8088/users");
    const users = await response.json();

    const matchingUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (matchingUser) {
      setCurrentUser(matchingUser);
      navigate("/catalog");
    } else {
      alert("Invalid login");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <form onSubmit={handleLoginSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button className="btn">Sign In</button>
      </form>

      <p>
        Do not have an account?{" "}
        <Link to="/welcome/createaccount">Create one</Link>
      </p>
    </div>
  );
};
