import { useEffect, useState } from "react";
import api from "../../services/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import {
  FaRobot,
  FaSave,
  FaPaperPlane,
  FaComments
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
  const [hcpList, setHcpList] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [doctorInfo, setDoctorInfo] = useState(null);
 const [materials, setMaterials] = useState([]);
 const [samples, setSamples] = useState([]);
 const [followup, setFollowup] = useState("");


  const [chatMessages, setChatMessages] = useState([
  {
    sender: "AI",
    text: "Hello! Tell me about your meeting with the doctor."
  }
  ]);

  const fetchDoctors = async () => {
  try {
    const response = await api.get("/hcp/");
    setHcpList(response.data);
  } catch (error) {
    console.error("Error loading doctors:", error);
  }
};

useEffect(() => {
  fetchDoctors();
}, []);

  const handleChange = (e) => {

  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: value,
  });

  if (name === "hcp") {

    const doctor = hcpList.find(
      (item) => item.hcp_id === Number(value)
    );

    setSelectedDoctor(doctor || null);

  }

};
  const generateSummary = async () => {

  if (!selectedDoctor) {
    alert("Please select a doctor");
    return;
  }

  setLoading(true);

  try {

    const payload = {
      doctor_name: selectedDoctor.hcp_name,
      specialty: selectedDoctor.specialty,
      interaction_text: `
Interaction Type: ${formData.interactionType}
Date: ${formData.date}
Time: ${formData.time}

Attendees:
${formData.attendees}

Topics:
${formData.topics}

Materials:
${formData.materials}

Samples:
${formData.samples}

Outcomes:
${formData.outcomes}

Follow-up:
${formData.followup}
      `,
      sentiment: "Positive"
    };

    const response = await api.post("/ai/summary", payload);

    setAiSummary(response.data.summary);
    setDoctorInfo(response.data.doctor);
    setMaterials(response.data.materials || []);
    setSamples(response.data.samples || []);
    setFollowup(response.data.followup || "");

  } catch (error) {

    console.error(error);

    alert("AI Summary Generation Failed");

  } finally {

    setLoading(false);

  }

};
 const handleSave = async () => {

  if (!selectedDoctor) {
    alert("Please select a doctor");
    return;
  }

  try {

    const payload = {

      hcp_id: selectedDoctor.hcp_id,

      interaction_type: formData.interactionType,

      interaction_date: formData.date,

      interaction_time: formData.time,

      attendees: formData.attendees,

      topics_discussed: formData.topics,

      ai_summary: aiSummary,

      sentiment: "Positive",

      outcomes: formData.outcomes,

      materials: formData.materials
        ? [
            {
              material_name: formData.materials,
              quantity: 1
            }
          ]
        : [],

      samples: formData.samples
        ? [
            {
              sample_name: formData.samples,
              quantity: 1
            }
          ]
        : [],

      followups: formData.followup
        ? [
            {
              followup_action: formData.followup,
              ai_suggested_followup: formData.followup,
              followup_date: formData.date,
              status: "Pending"
            }
          ]
        : []

    };

    await api.post("/interaction/", payload);

    alert("Interaction Saved Successfully");

  } catch (error) {

    console.error(error);

    alert("Failed to save interaction");

  }

};
 const sendChat = async () => {

  if (!selectedDoctor) {
    alert("Please select a doctor");
    return;
  }

  if (!chatInput.trim()) {
    alert("Please enter a message");
    return;
  }

  const userMessage = chatInput;

  setChatMessages([
    ...chatMessages,
    {
      sender: "You",
      text: userMessage
    }
  ]);

  setChatInput("");

  try {

    const payload = {
      doctor_name: selectedDoctor.hcp_name,
      specialty: selectedDoctor.specialty,
      interaction_text: userMessage,
      sentiment: "Positive"
    };

    const response = await api.post("/ai/summary", payload);

    setChatMessages(prev => [
      ...prev,
      {
        sender: "AI",
        text: response.data.summary
      }
    ]);

    setAiSummary(response.data.summary);

  } catch (error) {

    console.error("Chat Error:", error);

    if (error.response) {
      alert(JSON.stringify(error.response.data));
    } else {
      alert(error.message);
    }

  }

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

                  {hcpList.map((doctor) => (
  <option
    key={doctor.hcp_id}
    value={doctor.hcp_id}
  >
    {doctor.hcp_name}
  </option>
))}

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

              <button
            className="save-btn"
         onClick={handleSave}
>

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

  <h3>
    <FaComments /> Conversation
  </h3>

  <div
    style={{
      height: "250px",
      overflowY: "auto",
      marginBottom: "10px",
      border: "1px solid #ddd",
      padding: "10px",
      borderRadius: "8px"
    }}
  >
    {chatMessages.map((msg, index) => (
      <div key={index} style={{ marginBottom: "10px" }}>
        <b>{msg.sender}:</b>
        <br />
        {msg.text}
      </div>
    ))}
  </div>

  <input
    type="text"
    placeholder="Type your interaction..."
    value={chatInput}
    onChange={(e) => setChatInput(e.target.value)}
    style={{
      width: "100%",
      padding: "10px",
      marginBottom: "10px"
    }}
  />

  <button
    className="ai-btn"
    onClick={sendChat}
  >
    Send
  </button>

</div>

            <div className="summary-box">

              <h3>Doctor Details</h3>

             <ul>
  <li>Doctor : {doctorInfo?.hcp_name || selectedDoctor?.hcp_name || "--"}</li>
  <li>Specialty : {doctorInfo?.specialty || selectedDoctor?.specialty || "--"}</li>
  <li>Hospital : {doctorInfo?.hospital || "--"}</li>
  <li>City : {doctorInfo?.city || "--"}</li>
</ul>

            </div>

            <div className="summary-box">

              <h3>Recommended Materials</h3>

              <ul>
  {materials.length > 0 ? (
    materials.map((item, index) => (
      <li key={index}>{item}</li>
    ))
  ) : (
    <li>No recommendation</li>
  )}
</ul>
            </div>

            <div className="summary-box">

              <h3>Recommended Samples</h3>

              <ul>
  {samples.length > 0 ? (
    samples.map((item, index) => (
      <li key={index}>{item}</li>
    ))
  ) : (
    <li>No samples</li>
  )}
</ul>

            </div>

            <div className="summary-box">

              <h3>Suggested Follow-up</h3>

              <p>
  {followup || "No follow-up suggestion"}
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