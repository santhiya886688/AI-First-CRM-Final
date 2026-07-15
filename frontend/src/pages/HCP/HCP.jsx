import { useEffect, useState } from "react";
import { FaUserMd, FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import api from "../../services/api";
import "./HCP.css";

function HCP() {

  const [formData, setFormData] = useState({
    hcp_name: "",
    specialty: "",
    hospital: "",
    city: "",
  });

  const [hcpList, setHcpList] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchHCPs();
  }, []);

  const fetchHCPs = async () => {
    try {
      const response = await api.get("/hcp/");
      setHcpList(response.data);
    } catch (error) {
      console.error("Error fetching HCPs", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const clearForm = () => {
    setFormData({
      hcp_name: "",
      specialty: "",
      hospital: "",
      city: "",
    });

    setEditingId(null);
  };

  const handleAdd = async () => {

    if (
      !formData.hcp_name ||
      !formData.specialty ||
      !formData.hospital ||
      !formData.city
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      if (editingId) {

        await api.put(`/hcp/${editingId}`, formData);

        alert("Doctor Updated Successfully");

      } else {

        await api.post("/hcp/", formData);

        alert("Doctor Added Successfully");

      }

      clearForm();

      fetchHCPs();

    } catch (error) {

  console.error(error);

  console.log(error.response);

  console.log(error.response?.data);

  alert(JSON.stringify(error.response?.data));

}

  };

  const handleEdit = (doctor) => {

    setEditingId(doctor.hcp_id);

    setFormData({
      hcp_name: doctor.hcp_name,
      specialty: doctor.specialty,
      hospital: doctor.hospital,
      city: doctor.city,
    });

  };

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(`/hcp/${id}`);

      fetchHCPs();

      alert("Doctor Deleted");

    } catch (error) {

      console.error(error);

      alert("Delete Failed");

    }

  };

  return (
    <>
      <Sidebar />
      <Navbar />

      <main className="hcp-page">

        <div className="hcp-header">

          <h1>

            <FaUserMd />

            HCP Management

          </h1>

          <p>

            Manage Healthcare Professionals

          </p>

        </div>

        <div className="hcp-container">

          <div className="hcp-form-card">

            <h2>

              {editingId ? "Update Doctor" : "Add Healthcare Professional"}

            </h2>

            <div className="form-group">

              <label>Doctor Name</label>

              <input
                type="text"
                name="hcp_name"
                value={formData.hcp_name}
                onChange={handleChange}
                placeholder="Dr. Raj Kumar"
              />

            </div>

            <div className="form-group">

              <label>Specialty</label>

              <input
                type="text"
                name="specialty"
                value={formData.specialty}
                onChange={handleChange}
                placeholder="Cardiology"
              />

            </div>

            <div className="form-group">

              <label>Hospital</label>

              <input
                type="text"
                name="hospital"
                value={formData.hospital}
                onChange={handleChange}
                placeholder="Apollo Hospital"
              />

            </div>

            <div className="form-group">

              <label>City</label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Chennai"
              />

            </div>

            <button
              className="add-btn"
              onClick={handleAdd}
            >
              <FaPlus />

              {editingId ? "Update HCP" : "Add HCP"}

            </button>

          </div>

          <div className="hcp-table-card">

            <h2>

              Doctor List

            </h2>

            <table>

              <thead>

                <tr>

                  <th>Name</th>

                  <th>Specialty</th>

                  <th>Hospital</th>

                  <th>City</th>

                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>
                                {hcpList.length > 0 ? (

                  hcpList.map((doctor) => (

                    <tr key={doctor.hcp_id}>

                      <td>{doctor.hcp_name}</td>

                      <td>{doctor.specialty}</td>

                      <td>{doctor.hospital}</td>

                      <td>{doctor.city}</td>

                      <td>

                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(doctor)}
                        >
                          <FaEdit />
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(doctor.hcp_id)}
                        >
                          <FaTrash />
                        </button>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="5"
                      style={{
                        textAlign: "center",
                        padding: "20px",
                        color: "#6b7280",
                      }}
                    >
                      No Doctors Found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </>

  );
}

export default HCP;