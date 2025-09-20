import { FaUserPlus, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

const RegistrationForm = () => {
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

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/user/createNewUser", {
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
     console.log(response)
      if (response.status === 201) {
        toast.success(response.data.message);
        setFormData({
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
      }
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
    }
  };

  return (
    <div className="card fade-in">
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <div className="card-header">
        <h2>
          <FaUserPlus /> Add New User
        </h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-flex">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="Enter full name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter email address"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              className="form-control"
              placeholder="Enter phone number"
              required
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              type="text"
              id="company"
              className="form-control"
              placeholder="Enter company name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="address-section">
          <h4>
            <FaMapMarkerAlt /> Address Information
          </h4>

          <div className="form-flex address-flex">
            <div className="form-group">
              <label htmlFor="street">Street</label>
              <input
                type="text"
                id="street"
                className="form-control"
                placeholder="Enter street address"
                value={formData.street}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                className="form-control"
                placeholder="Enter city"
                value={formData.city}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="zipcode">Zipcode</label>
              <input
                type="text"
                id="zipcode"
                className="form-control"
                placeholder="Enter zipcode"
                value={formData.zipcode}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="latitude">Latitude</label>
              <input
                type="number"
                id="latitude"
                className="form-control"
                placeholder="Enter latitude"
                value={formData.latitude}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="longitude">Longitude</label>
              <input
                type="number"
                id="longitude"
                className="form-control"
                placeholder="Enter longitude"
                value={formData.longitude}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
        <button type="submit" className="btn btn-primary" >
          Create User
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
