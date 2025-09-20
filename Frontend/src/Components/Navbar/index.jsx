import { FaUsersGear } from "react-icons/fa6";
import { Link } from "react-router-dom";
import "./index.css";
const Navbar = () => {
  return (
    <nav className="navbar-container">
      <div className="main-heading">
        <div className="logo-container">
          <FaUsersGear className="logo" />
          <h1>User Management Dashboard</h1>
        </div>
        <div className="navLinks-container">
          <p>
            <Link to="/">Dashboard</Link>
          </p>
          <p>
            <Link to="/registartion">Create New User</Link>
          </p>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
