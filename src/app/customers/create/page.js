"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function CreateCustomer() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    designation: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Customer Data:", formData);
    alert("Customer Created (Demo)");
  };

  return (
    <ProtectedRoute>
      <div className="admin-layout">
        <Sidebar />

        <div className="main">
          {/* Header */}
          <div className="page-header">
            <div>
              <h2>Create Customer</h2>
              <p className="breadcrumb">
                Home / Customers / Create
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="form-card">
            <h3 className="form-title">Personal Information</h3>
            <p className="form-subtitle">
              Following information is publicly displayed, be careful!
            </p>

            <form onSubmit={handleSubmit} className="customer-form">

              {/* Avatar Upload */}
              <div className="form-row">
                <label>Avatar</label>
                <input type="file" />
              </div>

              <div className="form-row">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter first name"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <label>Phone</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter phone"
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <label>Company</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Company name"
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <label>Designation</label>
                <input
                  type="text"
                  name="designation"
                  placeholder="Designation"
                  onChange={handleChange}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn">
                  Save Customer
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
