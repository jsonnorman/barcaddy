import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const RegisterPage = ({ setCurrentUser }) => {
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    phone: "",
    role: "user"
  });

  const handleFieldChange = (event) => {
    setFormValues({ ...formValues, [event.target.name]: event.target.value });
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();

    const response = await fetch("http://localhost:8088/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formValues)
    });

    const newUser = await response.json();

    setCurrentUser(newUser);
    navigate("/catalog");
  };

  return (
    <div className="register-container">
      <h2>Create Account</h2>

      <form onSubmit={handleRegisterSubmit}>
        <input
          name="first_name"
          placeholder="First Name"
          onChange={handleFieldChange}
          required
        />
        <input
          name="last_name"
          placeholder="Last Name"
          onChange={handleFieldChange}
          required
        />
        <input
          name="email"
          placeholder="Email"
          onChange={handleFieldChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleFieldChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleFieldChange}
        />

        <button className="btn">Create Account</button>
      </form>
    </div>
  );
};

