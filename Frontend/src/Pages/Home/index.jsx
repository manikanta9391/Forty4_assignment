import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import axios from 'axios';
import './index.css';

const Home = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://localhost:5000/user/getAllUsers");
        if (response.data.status === "success" && response.data.users) {
          setUsers(response.data.users);
        } else {
          setUsers([]);
        }
      } catch (error) {
        console.error("Error fetching users:", error.message);
        setUsers([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (isLoading) {
    return (
      <div className='loader'>
        <ClipLoader size={100} color="#2563eb" />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="cards-container">
        {users.length > 0 ? (
          users.map((user) => (
            <div key={user._id} className="card">
              <div className="card-header">
                <div className="avatar">{user.initials || user.name[0]}</div>
                <div className="user-info">
                  <h3 className="user-name">{user.name}</h3>
                  <p className="user-email">{user.email}</p>
                </div>
              </div>
              <Link to={`/user/${user._id}`}>
                <button className="view-button">View Details</button>
              </Link>
            </div>
          ))
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
