"use client";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [trainerOpen, setTrainerOpen] = useState(true);
  const [customerOpen, setCustomerOpen] = useState(true);

  const isActive = (path) => pathname === path;

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        FIT ADMIN
      </div>

      <div className="sidebar-section">NAVIGATION</div>

      <div
        className={`sidebar-item ${isActive("/dashboard") ? "active" : ""}`}
        onClick={() => router.push("/dashboard")}
      >
        Dashboard
      </div>

      {/* Trainers */}
      <div
        className="sidebar-item expandable"
        onClick={() => setTrainerOpen(!trainerOpen)}
      >
        Trainers
        <span className="arrow">{trainerOpen ? "▾" : "▸"}</span>
      </div>

      {trainerOpen && (
        <div className="submenu">
          <div
            className={`submenu-item ${isActive("/trainers") ? "active" : ""}`}
            onClick={() => router.push("/trainers")}
          >
            All Trainers
          </div>

          <div
            className={`submenu-item ${isActive("/trainers/requests") ? "active" : ""}`}
            onClick={() => router.push("/trainers/requests")}
          >
            Trainer Requests
          </div>
        </div>
      )}

      {/* Customers */}
      <div
        className="sidebar-item expandable"
        onClick={() => setCustomerOpen(!customerOpen)}
      >
        Customers
        <span className="arrow">{customerOpen ? "▾" : "▸"}</span>
      </div>

      {customerOpen && (
        <div className="submenu">
          <div
            className={`submenu-item ${isActive("/customers") ? "active" : ""}`}
            onClick={() => router.push("/customers")}
          >
            All Customers
          </div>

          <div
            className={`submenu-item ${isActive("/customers/create") ? "active" : ""}`}
            onClick={() => router.push("/customers/create")}
          >
            Create Customer
          </div>
        </div>
      )}
    </div>
  );
}
