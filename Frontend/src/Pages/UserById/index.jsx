import { FaUserPlus, FaMapMarkerAlt } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import './index.css';
import { useParams ,useNavigate} from "react-router-dom";

const UserForm = () => {
  const {id}=useParams()
  const navigate=useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    street: "",
    city: "",
    zipcode: "",
    latitude: "",
    longitude: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/user/userById/${id}`);
        if (response.data.status === "success") {
          const user = response.data.user;
          setFormData({
            name: user.name || "",
            email: user.email || "",
            phone: user.phone || "",
            company: user.company || "",
            street: user.address?.street || "",
            city: user.address?.city || "",
            zipcode: user.address?.zipcode || "",
            latitude: user.address?.geo?.lat || "",
            longitude: user.address?.geo?.lng || "",
          });
        }
      } catch (error) {
        toast.error("Failed to fetch user data!");
      }
    };
    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleUpdate = async () => {
    try {
      const response = await axios.put(`http://localhost:5000/user/update/${id}`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        address: {
          street: formData.street,
          city: formData.city,
          zipcode: formData.zipcode,
          geo: {
            lat: formData.latitude ? parseFloat(formData.latitude) : 0,
            lng: formData.longitude ? parseFloat(formData.longitude) : 0,
          },
        },
      });

      if (response.data.status === "success") {
        toast.success("User updated successfully!");
        setIsEditing(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update user!");
    }
  };

  const handleDelete = async () => {
    try {
      const response = await axios.delete(`http://localhost:5000/user/delteUser/${id}`);
      if (response.data.status === "success") {
        toast.success("User deleted successfully!");
        setTimeout(() => {
        navigate('/');
      }, 1000);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete user!");
    }
  };

  return (
    <div className="card fade-in">
      <ToastContainer 
        position="top-right"
        autoClose={3000}
      />

      <div className="card-header">
        <h2>
          <FaUserPlus /> User Details
        </h2>
      </div>

      <div className="form-flex">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input type="text" id="name" value={formData.name} onChange={handleChange} disabled={!isEditing} className="form-control"/>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input type="email" id="email" value={formData.email} onChange={handleChange} disabled={!isEditing} className="form-control"/>
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone *</label>
          <input type="tel" id="phone" value={formData.phone} onChange={handleChange} disabled={!isEditing} className="form-control"/>
        </div>

        <div className="form-group">
          <label htmlFor="company">Company</label>
          <input type="text" id="company" value={formData.company} onChange={handleChange} disabled={!isEditing} className="form-control"/>
        </div>
      </div>

      
      <div className="address-section">
        <h4>
          <FaMapMarkerAlt /> Address Information
        </h4>
        <div className="form-flex address-flex">
          <div className="form-group">
            <label htmlFor="street">Street</label>
            <input type="text" id="street" value={formData.street} onChange={handleChange} disabled={!isEditing} className="form-control"/>
          </div>

          <div className="form-group">
            <label htmlFor="city">City</label>
            <input type="text" id="city" value={formData.city} onChange={handleChange} disabled={!isEditing} className="form-control"/>
          </div>

          <div className="form-group">
            <label htmlFor="zipcode">Zipcode</label>
            <input type="text" id="zipcode" value={formData.zipcode} onChange={handleChange} disabled={!isEditing} className="form-control"/>
          </div>

          <div className="form-group">
            <label htmlFor="latitude">Latitude</label>
            <input type="number" id="latitude" value={formData.latitude} onChange={handleChange} disabled={!isEditing} className="form-control"/>
          </div>

          <div className="form-group">
            <label htmlFor="longitude">Longitude</label>
            <input type="number" id="longitude" value={formData.longitude} onChange={handleChange} disabled={!isEditing} className="form-control"/>
          </div>
        </div>
      </div>

      <div className="button-group" style={{ marginTop: "20px" }}>
        {!isEditing ? (
          <button onClick={handleEditToggle} className="btn btn-primary">Edit</button>
        ) : (
          <button onClick={handleUpdate} className="btn btn-success">Save</button>
        )}
        <button onClick={handleDelete} className="btn btn-danger">Delete</button>
      </div>
    </div>
  );
};

export default UserForm;
