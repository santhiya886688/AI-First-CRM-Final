import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import {
  FaRobot,
  FaSave,
  FaPaperPlane,
} from "react-icons/fa";

import "./LogInteraction.css";

function LogInteraction() {

  const [formData, setFormData] = useState({
    hcp: "",
    interactionType: "",
    date: "",
    time: "",
    attendees: "",
    topics: "",
    materials: "",
    samples: "",
    outcomes: "",
    followup: ""
  });

  const [aiSummary, setAiSummary] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateSummary = () => {
    setAiSummary(
      "AI Summary will appear here after backend integration."
    );
  };

  return (
    <>
      <Sidebar />
      <Navbar />

      <main className="interaction-page">

        <div className="interaction-container">

          {/* Left Section */}

          <div className="interaction-form">

            <div className="page-title">

              <h2>Log HCP Interaction</h2>

              <p>
                Record doctor interactions and generate AI insights.
              </p>

            </div>

            <div className="form-grid">

              <div className="form-group">

                <label>HCP Name</label>

                <select
                  name="hcp"
                  value={formData.hcp}
                  onChange={handleChange}
                >

                  <option value="">
                    Select Doctor
                  </option>

                  <option>
                    Dr. Raj Kumar
                  </option>

                  <option>
                    Dr. Priya
                  </option>

                  <option>
                    Dr. Sharma
                  </option>

                </select>

              </div>

              <div className="form-group">

                <label>Interaction Type</label>

                <select
                  name="interactionType"
                  value={formData.interactionType}
                  onChange={handleChange}
                >

                  <option value="">
                    Select
                  </option>

                  <option>
                    Face to Face
                  </option>

                  <option>
                    Phone Call
                  </option>

                  <option>
                    Video Meeting
                  </option>

                </select>

              </div>

              <div className="form-group">

                <label>Date</label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />

              </div>

              <div className="form-group">

                <label>Time</label>

                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                />

              </div>

            </div>

            <div className="form-group">

              <label>Attendees</label>

              <input
                type="text"
                name="attendees"
                placeholder="Enter attendees"
                value={formData.attendees}
                onChange={handleChange}
              />

            </div>

            <div className="form-group">

              <label>Topics Discussed</label>

              <textarea
                rows="4"
                name="topics"
                placeholder="Enter discussion topics..."
                value={formData.topics}
                onChange={handleChange}
              />

            </div>

            <div className="form-grid">

              <div className="form-group">

                <label>Materials Shared</label>

                <textarea
                  rows="3"
                  name="materials"
                  placeholder="Materials shared"
                  value={formData.materials}
                  onChange={handleChange}
                />

              </div>

              <div className="form-group">

                <label>Samples Distributed</label>

                <textarea
                  rows="3"
                  name="samples"
                  placeholder="Samples distributed"
                  value={formData.samples}
                  onChange={handleChange}
                />

              </div>

            </div>
                              <div className="form-group">

              <label>Outcomes</label>

              <textarea
                rows="3"
                name="outcomes"
                placeholder="Enter meeting outcomes..."
                value={formData.outcomes}
                onChange={handleChange}
              />

            </div>

            <div className="form-group">

              <label>Follow-up Plan</label>

              <textarea
                rows="3"
                name="followup"
                placeholder="Enter follow-up plan..."
                value={formData.followup}
                onChange={handleChange}
              />

            </div>

            <div className="button-group">

              <button
                className="ai-btn"
                onClick={generateSummary}
              >
                <FaRobot />
                Generate AI Summary
              </button>

              <button className="save-btn">

                <FaSave />

                Save Interaction

              </button>

            </div>

          </div>

          {/* Right Side */}

          <div className="ai-panel">

            <h2>

              <FaRobot />

              AI Assistant

            </h2>

            <div className="summary-box">

              <h3>AI Summary</h3>

              <p>

                {aiSummary ||
                  "Click 'Generate AI Summary' to view AI-generated insights."}

              </p>

            </div>

            <div className="summary-box">

              <h3>Doctor Details</h3>

              <ul>

                <li>Specialty : --</li>

                <li>Hospital : --</li>

                <li>City : --</li>

              </ul>

            </div>

            <div className="summary-box">

              <h3>Recommended Materials</h3>

              <ul>

                <li>Product Brochure</li>

                <li>Clinical Trial Report</li>

              </ul>

            </div>

            <div className="summary-box">

              <h3>Recommended Samples</h3>

              <ul>

                <li>Medicine Sample Kit</li>

              </ul>

            </div>

            <div className="summary-box">

              <h3>Suggested Follow-up</h3>

              <p>

                Schedule a follow-up visit within two weeks.

              </p>

            </div>

            <button className="send-btn">

              <FaPaperPlane />

              Send to CRM

            </button>

          </div>

        </div>

      </main>

    </>
  );
}

export default LogInteraction;