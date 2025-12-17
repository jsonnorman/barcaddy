import { Link } from "react-router-dom";

export const WelcomePage = () => {
  return (
    <div className="welcome-container">
      <img
        className="welcome-image"
        src="https://lh3.googleusercontent.com/d/1jLY3tH5RSVlUgacItFsy-ipnmHJtAUsL"
        alt="BarCaddy mobile bar cart" />

      <h1>Welcome to BarCaddy</h1>
      <p>The Mobile Bar Cart Ordering System</p>

      <Link className="btn" to="/welcome/login">
        Continue to Login
      </Link>
    </div>
  );
};
