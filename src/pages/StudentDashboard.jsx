import { useState, useEffect } from "react";

function StudentDashboard() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    window.location.href = "/";
    return null;
  }

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const allComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    const myComplaints = allComplaints.filter(
      (c) => c.email === user.email
    );

    setComplaints(myComplaints);
  }, [user.email]);

  const submitComplaint = () => {
    if (
      !title ||
      !description ||
      !category ||
      !priority
    ) {
      alert("Please fill all fields");
      return;
    }

    let allComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    const newComplaint = {
      id: Date.now(),
      name: user.name,
      email: user.email,
      title,
      description,
      category,
      priority,
      status: "Pending",
      reply: "",
      date: new Date().toLocaleString(),
    };

    allComplaints.push(newComplaint);

    localStorage.setItem(
      "complaints",
      JSON.stringify(allComplaints)
    );

    alert("Complaint Submitted Successfully");

    window.location.reload();
  };

  const deleteComplaint = (id) => {
    let allComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    allComplaints = allComplaints.filter(
      (c) => c.id !== id
    );

    localStorage.setItem(
      "complaints",
      JSON.stringify(allComplaints)
    );

    window.location.reload();
  };

  const totalComplaints = complaints.length;

  const pendingComplaints =
    complaints.filter(
      (c) => c.status === "Pending"
    ).length;

  const resolvedComplaints =
    complaints.filter(
      (c) => c.status === "Resolved"
    ).length;

  return (
    <div>
      <div className="dashboard-header">
        <h1> Student Dashboard</h1>

        <button
          onClick={() => {
            localStorage.removeItem("currentUser");
            window.location.href = "/";
          }}
        >
          Logout
        </button>

        <button
          onClick={() => {
            window.location.href = "/leave";
          }}
        >
          Apply Leave
        </button>
      </div>

      <div className="profile-card">
        <h2>👤 Student Profile</h2>

        <p>
          <strong>Name:</strong> {user.name}
        </p>

        <p>
          <strong>Email:</strong> {user.email}
        </p>

        <p>
          <strong>Role:</strong> Student
        </p>
      </div>

      <h2> Complaint Summary</h2>

      <div className="summary">
        <div className="summary-card">
          <h2>Total</h2>
          <p>{totalComplaints}</p>
        </div>

        <div className="summary-card">
          <h2>Pending</h2>
          <p>{pendingComplaints}</p>
        </div>

        <div className="summary-card">
          <h2>Resolved</h2>
          <p>{resolvedComplaints}</p>
        </div>
      </div>

      <hr />

      <div className="card">
        <h2>Raise Complaint</h2>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="">
            Select Category
          </option>

          <option value="Infrastructure">
            Infrastructure
          </option>

          <option value="Library">
            Library
          </option>

          <option value="Lab">
            Lab
          </option>

          <option value="Transport">
            Transport
          </option>

          <option value="Classroom">
            Classroom
          </option>
        </select>

        <br /><br />

        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
        >
          <option value="">
            Select Priority
          </option>

          <option value="Low">
            Low
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="High">
            High
          </option>
        </select>

        <br /><br />

        <input
          type="text"
          placeholder="Complaint Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <br /><br />

        <textarea
          placeholder="Complaint Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <br /><br />

        <button onClick={submitComplaint}>
          Submit Complaint
        </button>
      </div>

      <h2> My Complaints</h2>

      {complaints.map((c) => (
        <div className="card" key={c.id}>
          <h3>{c.title}</h3>

          <p>{c.description}</p>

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
            <strong>HOD Reply:</strong>{" "}
            {c.reply ||
              "No reply yet"}
          </p>

          {c.status ===
            "Pending" && (
            <button
              onClick={() =>
                deleteComplaint(
                  c.id
                )
              }
            >
              Delete Complaint
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default StudentDashboard;