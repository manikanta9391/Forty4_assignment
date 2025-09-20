import { useState, useEffect } from "react";
import { FaUserFriends } from "react-icons/fa";
import axios from "axios";
import "./index.css";
const Sidebar = () => {
  const [totalUsers, setTotalUsers] = useState(0);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/user/getAllUsers"
        );
        setTotalUsers(response.data.users.length || 0);
      } catch (error) {
        console.error("Error fetching users:", error.message);
        setTotalUsers(0);
      }
    };
    fetchUsers();
    setInterval(fetchUsers, 2000);
  }, []);
  return (
    <div className="sidebar-container">
      <div className="user-containers">
        <div className="user-heading">
          <FaUserFriends className="user-icon" />
          <h2>Users</h2>
        </div>
        <div className="total-container">
          <div className="details">
            <h3>{totalUsers}</h3>
            <p>Total Users in System</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Sidebar;
