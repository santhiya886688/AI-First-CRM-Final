import { useEffect, useState } from "react";
import api from "../../services/api";
import {
  FaUserMd,
  FaClipboardList,
  FaClock,
  FaRobot,
  FaPlus,
  FaHistory,
  FaArrowRight
} from "react-icons/fa";

import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";

import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
  total_hcp: 0,
  total_interactions: 0,
  pending_followups: 0,
  ai_summaries: 0,
  recent_interactions: [],
});

const [loading, setLoading] = useState(true);

useEffect(() => {

  const loadDashboard = async () => {

    try {

      const response = await api.get("/dashboard/stats");

      setStats(response.data);

    } catch (error) {

      console.error("Dashboard Error:", error);

    } finally {

      setLoading(false);

    }

  };

  loadDashboard();

}, []);

return (
           
    <>
      <Sidebar />
      <Navbar />

      <main className="dashboard-content">

        {/* Header */}

        <section className="dashboard-header">

          <div>
            <h1>Dashboard</h1>
            <p>
              Welcome to AI-First Pharmaceutical CRM
            </p>
          </div>

        </section>

        {/* KPI Cards */}

        <section className="stats-grid">

          <div className="stat-card">

            <div className="stat-icon blue">
              <FaUserMd />
            </div>

            <div>
              <h2>{loading ? "..." : stats.total_hcp}</h2>
              <p>Total HCP</p>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon green">
              <FaClipboardList />
            </div>

            <div>
              <h2>{loading ? "..." : stats.total_interactions}</h2>
              <p>Interactions</p>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon orange">
              <FaClock />
            </div>

            <div>
              <h2>{loading ? "..." : stats.pending_followups}</h2>
              <p>Pending Follow-ups</p>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon purple">
              <FaRobot />
            </div>

            <div>
              <h2>{loading ? "..." : stats.ai_summaries}</h2>
              <p>AI Summaries</p>
            </div>

          </div>

        </section>

        {/* Bottom Section */}

        <section className="dashboard-bottom">

          {/* Recent Interactions */}

          <div className="recent-card">

            <div className="card-header">
              <h2>Recent Interactions</h2>
            </div>

            <table>

              <thead>

                <tr>
                  <th>Doctor</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>

              </thead>

             <tbody>

  {loading ? (

    <tr>
      <td colSpan="4">Loading...</td>
    </tr>

  ) : stats.recent_interactions.length === 0 ? (

    <tr>
      <td colSpan="4">No interactions found</td>
    </tr>

  ) : (

    stats.recent_interactions.map((item, index) => (

      <tr key={index}>

        <td>{item.doctor}</td>

        <td>{item.type}</td>

        <td>{item.date}</td>

        <td>
          <span className="badge success">
            {item.status}
          </span>
        </td>

      </tr>

    ))

  )}

</tbody>

            </table>

          </div>

          {/* Quick Actions */}

          <div className="quick-card">

            <h2>Quick Actions</h2>

            <button>

              <FaPlus />

              Add HCP

            </button>

            <button>

              <FaClipboardList />

              Log Interaction

            </button>

            <button>

              <FaRobot />

              Generate AI Summary

            </button>

            <button>

              <FaHistory />

              View History

            </button>

            <a href="/log-interaction">

              Go to Interaction Page

              <FaArrowRight />

            </a>

          </div>

        </section>

      </main>

    </>
  );
}

export default Dashboard;