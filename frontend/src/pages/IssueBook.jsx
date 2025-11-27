import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient.js";

const IssueBook = () => {
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({
    bookId: "",
    memberId: "",
    dueDate: ""
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [bookRes, memberRes] = await Promise.all([
          axiosClient.get("/books"),
          axiosClient.get("/members")
        ]);
        setBooks(bookRes.data);
        setMembers(memberRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await axiosClient.post("/issues/issue", form);
      setMessage("Book issued successfully");
      setForm({ bookId: "", memberId: "", dueDate: "" });
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Failed to issue book");
    }
  };

  return (
    <div className="page">
      <h1>Issue Book</h1>
      <form className="form" onSubmit={handleSubmit}>
        <select
          name="bookId"
          value={form.bookId}
          onChange={handleChange}
          required
        >
          <option value="">Select Book</option>
          {books.map((b) => (
            <option key={b._id} value={b._id}>
              {b.title} ({b.availableCopies} available)
            </option>
          ))}
        </select>

        <select
          name="memberId"
          value={form.memberId}
          onChange={handleChange}
          required
        >
          <option value="">Select Member</option>
          {members.map((m) => (
            <option key={m._id} value={m._id}>
              {m.name} ({m.rollNo})
            </option>
          ))}
        </select>

        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          required
        />

        <button type="submit">Issue</button>
        {message && <p className="info">{message}</p>}
      </form>
    </div>
  );
};

export default IssueBook;
