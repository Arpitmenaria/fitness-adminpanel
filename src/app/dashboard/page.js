import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <div className="admin-layout">
        <Sidebar />
        <div className="main">
          <h1>Dashboard</h1>

          <div className="cards">
            <div className="card">Total Trainers: 45</div>
            <div className="card">Total Customers: 120</div>
            <div className="card">Active Plans: 75</div>
            <div className="card">Revenue: ₹50,000</div>
          </div>

          <div className="chart">
            <h3>Demo Graph</h3>
            <div className="fake-graph"></div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
