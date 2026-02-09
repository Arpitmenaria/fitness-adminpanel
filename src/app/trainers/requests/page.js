"use client";
import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useState } from "react";

export default function TrainerRequests() {
  const [requests, setRequests] = useState([
    {
      id: 1,
      firstName: "Rahul",
      lastName: "Sharma",
      email: "rahul@gmail.com",
      phone: "9876543210",
      speciality: "Strength Training",
      status: "Pending",
      createdAt: "2026-02-09T10:30:00Z",
    },
    {
      id: 2,
      firstName: "Anjali",
      lastName: "Verma",
      email: "anjali@gmail.com",
      phone: "9988776655",
      speciality: "Yoga",
      status: "Pending",
      createdAt: "2026-02-08T14:15:00Z",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    );
  };

  return (
    <ProtectedRoute>
      <div className="admin-layout">
        <Sidebar />

        <div className="main">
          {/* Header */}
          <div className="page-header">
            <div>
              <h2>Trainer Requests</h2>
              <p className="breadcrumb">
                Home / Trainers / Requests
              </p>
            </div>
          </div>

          {/* Card */}
          <div className="table-card">
            <table className="styled-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Speciality</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((req) => (
                  <tr key={req.id}>
                    <td>
                      {req.firstName} {req.lastName}
                    </td>
                    <td>{req.email}</td>
                    <td>{req.phone}</td>
                    <td>{req.speciality}</td>
                    <td>
                      {new Date(req.createdAt).toLocaleString()}
                    </td>
                    <td>
                      <span
                        className={`status ${
                          req.status === "Approved"
                            ? "active"
                            : req.status === "Rejected"
                            ? "rejected"
                            : "pending"
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>
                    <td>
                      {req.status === "Pending" ? (
                        <>
                          <button
                            className="approve-btn"
                            onClick={() =>
                              updateStatus(req.id, "Approved")
                            }
                          >
                            Approve
                          </button>
                          <button
                            className="reject-btn"
                            onClick={() =>
                              updateStatus(req.id, "Rejected")
                            }
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        "-"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
