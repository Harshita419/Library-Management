import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient.js";

const IssuedList = () => {
  const [issues, setIssues] = useState([]);

  const loadIssues = async () => {
    try {
      const res = await axiosClient.get("/issues");
      setIssues(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadIssues();
  }, []);

  const handleReturn = async (id) => {
    if (!confirm("Return this book?")) return;
    try {
      await axiosClient.post(`/issues/return/${id}`);
      loadIssues();
    } catch (err) {
      console.error(err);
      alert("Failed to return");
    }
  };

  return (
    <div className="page">
      <h1>Issued Books</h1>
      <table>
        <thead>
          <tr>
            <th>Book</th>
            <th>Member</th>
            <th>Issued By</th>
            <th>Issue Date</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Fine</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((i) => (
            <tr key={i._id}>
              <td>{i.bookId?.title}</td>
              <td>{i.memberId?.name}</td>
              <td>{i.issuedBy?.name}</td>
              <td>{new Date(i.issueDate).toLocaleDateString()}</td>
              <td>{new Date(i.dueDate).toLocaleDateString()}</td>
              <td>{i.status}</td>
              <td>{i.fineAmount}</td>
              <td>
                {
                i.status === "issued" && (
                  <button onClick={() => handleReturn(i._id)}>Return</button>
                )}
              </td>
            </tr>
          ))}
          {issues.length === 0 && (
            <tr>
              <td colSpan="8">No records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default IssuedList;
