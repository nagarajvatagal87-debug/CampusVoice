import { useEffect, useState } from "react";

function HODDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("complaints")) || [];

    setComplaints(data);
  }, []);

  const updateStatus = (id, status) => {
    let allComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    allComplaints = allComplaints.map((c) =>
      c.id === id ? { ...c, status } : c
    );

    localStorage.setItem(
      "complaints",
      JSON.stringify(allComplaints)
    );

    setComplaints(allComplaints);
  };

  const addReply = (id) => {
    const message = prompt("Enter Reply");

    if (!message) return;

    let allComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    allComplaints = allComplaints.map((c) =>
      c.id === id
        ? { ...c, reply: message }
        : c
    );

    localStorage.setItem(
      "complaints",
      JSON.stringify(allComplaints)
    );

    setComplaints(allComplaints);

    alert("Reply Sent Successfully");
  };

  const total = complaints.length;

  const pending = complaints.filter(
    (c) => c.status === "Pending"
  ).length;

  const progress = complaints.filter(
    (c) => c.status === "In Progress"
  ).length;

  const resolved = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  return (
    <div>
      <div className="dashboard-header">
        <h1> HOD Dashboard</h1>

        <button
          onClick={() => {
            window.location.href = "/";
          }}
        >
          Logout
        </button>

        <button
          onClick={() => {
            window.location.href =
              "/leave-management";
          }}
        >
          Manage Leave Requests
        </button>
      </div>

      <h2>Complaint Statistics</h2>

      <div className="summary">
        <div className="summary-card">
          <h2>Total</h2>
          <p>{total}</p>
        </div>

        <div className="summary-card">
          <h2>Pending</h2>
          <p>{pending}</p>
        </div>

        <div className="summary-card">
          <h2>Progress</h2>
          <p>{progress}</p>
        </div>

        <div className="summary-card">
          <h2>Resolved</h2>
          <p>{resolved}</p>
        </div>
      </div>

      <hr />

      <div className="card">
        <h2>🔍 Search Complaint</h2>

        <input
          type="text"
          placeholder="Search Student Name"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <h2> Student Complaints</h2>

      {complaints
        .filter((c) =>
          c.name
            .toLowerCase()
            .includes(search.toLowerCase())
        )
        .map((c) => (
          <div className="card" key={c.id}>
            <h3>{c.title}</h3>

            <p>
              <strong>Student:</strong>{" "}
              {c.name}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {c.email}
            </p>

            <p>
              <strong>Description:</strong>{" "}
              {c.description}
            </p>

            <p>
              <strong>Category:</strong>{" "}
              {c.category}
            </p>

            <p>
              <strong>Priority:</strong>{" "}
              {c.priority}
            </p>

            <p>
              <strong>Status:</strong>

              {c.status === "Pending" &&
                " 🟡 Pending"}

              {c.status ===
                "In Progress" &&
                " 🔵 In Progress"}

              {c.status ===
                "Resolved" &&
                " 🟢 Resolved"}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {c.date}
            </p>

            <p>
              <strong>Reply:</strong>{" "}
              {c.reply ||
                "No reply sent"}
            </p>

            <button
              onClick={() =>
                updateStatus(
                  c.id,
                  "In Progress"
                )
              }
            >
              In Progress
            </button>

            <button
              onClick={() =>
                updateStatus(
                  c.id,
                  "Resolved"
                )
              }
            >
              Resolved
            </button>

            <button
              onClick={() =>
                addReply(c.id)
              }
            >
              Reply
            </button>
          </div>
        ))}
    </div>
  );
}

export default HODDashboard;