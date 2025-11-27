import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient.js";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    totalCopies: 1,
    availableCopies: 1
  });
  const [editingId, setEditingId] = useState(null);

  const loadBooks = async () => {
    try {
      const res = await axiosClient.get("/books", {
        params: { search }
      });
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
     
    loadBooks();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axiosClient.put(`/books/${editingId}`, form);
      } else {
        await axiosClient.post("/books", form);
      }
      setForm({
        title: "",
        author: "",
        category: "",
        isbn: "",
        totalCopies: 1,
        availableCopies: 1
      });
      setEditingId(null);
      loadBooks();
    } catch (err) {
      console.error(err);
      alert("Error saving book");
    }
  };

  const handleEdit = (book) => {
    setEditingId(book._id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category || "",
      isbn: book.isbn || "",
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies
    });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this book?")) return;
    try {
      await axiosClient.delete(`/books/${id}`);
      loadBooks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    loadBooks();
  };

  return (
    <div className="page">
      <h1>Books</h1>

      <div className="two-columns">
        <div>
          <h3>{editingId ? "Edit Book" : "Add Book"}</h3>
          <form className="form" onSubmit={handleSubmit}>
            <input
              name="title"
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
              required
            />
            <input
              name="author"
              placeholder="Author"
              value={form.author}
              onChange={handleChange}
              required
            />
            <input
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
            />
            <input
              name="isbn"
              placeholder="ISBN"
              value={form.isbn}
              onChange={handleChange}
            />
            <input
              name="totalCopies"
              type="number"
              placeholder="Total Copies"
              value={form.totalCopies}
              onChange={handleChange}
              min={1}
            />
            <input
              name="availableCopies"
              type="number"
              placeholder="Available Copies"
              value={form.availableCopies}
              onChange={handleChange}
              min={0}
            />
            <button type="submit">
              {editingId ? "Update Book" : "Add Book"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({
                    title: "",
                    author: "",
                    category: "",
                    isbn: "",
                    totalCopies: 1,
                    availableCopies: 1
                  });
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        <div>
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              placeholder="Search title/author/category"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Total</th>
                <th>Available</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map((b) => (
                <tr key={b._id}>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.category}</td>
                  <td>{b.totalCopies}</td>
                  <td>{b.availableCopies}</td>
                  <td>
                    <button onClick={() => handleEdit(b)}>Edit</button>
                    <button onClick={() => handleDelete(b._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {books.length === 0 && (
                <tr>
                  <td colSpan="6">No books found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Books;
