import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient.js";

const Members = () => {
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    rollNo: "",
    department: ""
  });
  const [editingId, setEditingId] = useState(null);

  const loadMembers = async () => {
    try {
      const res = await axiosClient.get("/members");
      setMembers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadMembers();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axiosClient.put(`/members/${editingId}`, form);
      } else {
        await axiosClient.post("/members", form);
      }
      setForm({
        name: "",
        email: "",
        phone: "",
        rollNo: "",
        department: ""
      });
      setEditingId(null);
      loadMembers();
    } catch (err) {
      console.error(err);
      alert("Error saving member");
    }
  };

  const handleEdit = (m) => {
    setEditingId(m._id);
    setForm({
      name: m.name,
      email: m.email || "",
      phone: m.phone || "",
      rollNo: m.rollNo || "",
      department: m.department || ""
    });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this member?")) return;
    try {
      await axiosClient.delete(`/members/${id}`);
      loadMembers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page">
      <h1>Members</h1>
      <div className="two-columns">
        <div>
          <h3>{editingId ? "Edit Member" : "Add Member"}</h3>
          <form className="form" onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
            />
            <input
              name="rollNo"
              placeholder="Roll No"
              value={form.rollNo}
              onChange={handleChange}
            />
            <input
              name="department"
              placeholder="Department"
              value={form.department}
              onChange={handleChange}
            />
            <button type="submit">
              {editingId ? "Update Member" : "Add Member"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({
                    name: "",
                    email: "",
                    phone: "",
                    rollNo: "",
                    department: ""
                  });
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        <div>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll</th>
                <th>Department</th>
                <th>Phone</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m._id}>
                  <td>{m.name}</td>
                  <td>{m.rollNo}</td>
                  <td>{m.department}</td>
                  <td>{m.phone}</td>
                  <td>
                    <button onClick={() => handleEdit(m)}>Edit</button>
                    <button onClick={() => handleDelete(m._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {members.length === 0 && (
                <tr>
                  <td colSpan="5">No members found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Members;
