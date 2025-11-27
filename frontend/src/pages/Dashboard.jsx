import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient.js";

const Dashboard = () => {
  const [stats, setStats] = useState({
    books: 0,
    members: 0,
    issues: 0,
    overdue: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksRes, membersRes, issuesRes] = await Promise.all([
          axiosClient.get("/books"),
          axiosClient.get("/members"),
          axiosClient.get("/issues")
        ]);

        const issues = issuesRes.data;
        const overdueCount = issues.filter((i) => i.status === "overdue").length;

        setStats({
          books: booksRes.data.length,
          members: membersRes.data.length,
          issues: issues.length,
          overdue: overdueCount
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <div className="cards">
        <div className="card">
          <h3>Total Books</h3>
          <p>{stats.books}</p>
        </div>
        <div className="card">
          <h3>Total Members</h3>
          <p>{stats.members}</p>
        </div>
        <div className="card">
          <h3>Total Issues</h3>
          <p>{stats.issues}</p>
        </div>
        <div className="card">
          <h3>Overdue</h3>
          <p>{stats.overdue}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
