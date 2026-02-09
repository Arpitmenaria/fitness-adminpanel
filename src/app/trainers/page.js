"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getTrainers } from "@/lib/api";

export default function Trainers() {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const response = await getTrainers();
      if (response.success) {
        setTrainers(response.data);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <ProtectedRoute>
      <div className="admin-layout">
        <Sidebar />
        <div className="main">
          <h2>All Trainers</h2>

          <table className="styled-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Specialities</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5">Loading...</td>
                </tr>
              ) : trainers.length === 0 ? (
                <tr>
                  <td colSpan="5">No trainers found</td>
                </tr>
              ) : (
                trainers.map((trainer) => (
                  <tr key={trainer.id}>
                    <td>
                      {trainer.firstName} {trainer.lastName}
                    </td>
                    <td>{trainer.email}</td>
                    <td>{trainer.phone}</td>
                    <td>
                      {trainer.specialities?.length || 0}
                    </td>
                    <td>
                      {new Date(trainer.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </ProtectedRoute>
  );
}
