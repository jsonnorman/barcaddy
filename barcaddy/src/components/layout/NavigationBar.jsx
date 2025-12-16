import { NavLink, useNavigate } from "react-router-dom";

export const NavigationBar = ({ handleLogout }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    handleLogout();
    navigate("/welcome/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">BarCaddy</h2>

      <div className="nav-links">
        <NavLink to="/catalog">Catalog</NavLink>
        <NavLink to="/placeOrder">Place Order</NavLink>
        <NavLink to="/orders">Orders</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <button onClick={handleLogoutClick} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};
