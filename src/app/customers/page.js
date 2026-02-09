"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getCustomers } from "@/lib/api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const response = await getCustomers();
      if (response.success) {
        setCustomers(response.data);
      }
      setLoading(false);
    }
    fetchData();
  }, []);
  const filteredCustomers = customers.filter((c) =>
    `${c.firstName} ${c.lastName} ${c.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <div className="admin-layout">
        <Sidebar />

        <div className="main">
          {/* Page Header */}
          <div className="page-header">
            <div>
              <h2>Customers</h2>
              <p className="breadcrumb">Home / Customers</p>
            </div>

            <button className="create-btn">
              + Create Customer
            </button>
          </div>

          {/* Table Card */}
          <div className="table-card">

            {/* Top Controls */}
            <div className="table-controls">
              <div>
                Show
                <select>
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                </select>
                entries
              </div>

              <div>
                Search:
                <input
                  type="text"
                  placeholder="Search..."
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {/* Table */}
            <table className="styled-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-cell">
                        <div className="avatar">
                          {customer.firstName[0]}
                        </div>
                        {customer.firstName} {customer.lastName}
                      </div>
                    </td>
                    <td>{customer.email}</td>
                    <td>{customer.phone}</td>
                    <td>
                      {new Date(customer.createdAt).toLocaleString()}
                    </td>
                    <td>
                      <span className="status active">
                        Active
                      </span>
                    </td>
                    <td>
                      <button className="view-btn">
                        View
                      </button>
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
