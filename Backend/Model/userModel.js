const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    trim: true,
  },
  phone: {
    type: String,
    required: [true, "Phone number is required"],
    trim: true,
  },
  company: {
    type: String,
    trim: true,
  },
  address: {
    street: { type: String, trim: true },
    city: { type: String, trim: true },
    zipcode: { type: String, trim: true },
    geo: {
      lat: { type: Number },
      lng: { type: Number },
    },
  },
}, { timestamps: true });

const userModel = mongoose.model("userDashboard", userSchema);
module.exports = userModel;
