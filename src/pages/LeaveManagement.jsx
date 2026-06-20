import { useEffect, useState } from "react";

function LeaveManagement() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("leaves")) || [];

    setLeaves(data);
  }, []);

  const updateStatus = (id, status) => {
    let allLeaves =
      JSON.parse(localStorage.getItem("leaves")) || [];

    allLeaves = allLeaves.map((leave) =>
      leave.id === id
        ? { ...leave, status }
        : leave
    );

    localStorage.setItem(
      "leaves",
      JSON.stringify(allLeaves)
    );

    setLeaves(allLeaves);
  };

  const addReply = (id) => {
    const reply = prompt(
      "Enter reply for student"
    );

    if (!reply) return;

    let allLeaves =
      JSON.parse(localStorage.getItem("leaves")) || [];

    allLeaves = allLeaves.map((leave) =>
      leave.id === id
        ? { ...leave, hodReply: reply }
        : leave
    );

    localStorage.setItem(
      "leaves",
      JSON.stringify(allLeaves)
    );

    setLeaves(allLeaves);
  };

  return (
    <div>
      <h1>Leave Management</h1>

      {leaves.length === 0 ? (
        <h3>No Leave Requests Found</h3>
      ) : (
        leaves.map((leave) => (
          <div
            key={leave.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px",
            }}
          >
            <h3>{leave.student}</h3>

            <p>
              <b>Leave Type:</b>{" "}
              {leave.leaveType}
            </p>

            <p>
              <b>From:</b>{" "}
              {leave.fromDate}
            </p>

            <p>
              <b>To:</b>{" "}
              {leave.toDate}
            </p>

            <p>
              <b>Reason:</b>{" "}
              {leave.reason}
            </p>

            <p>
              <b>Status:</b>{" "}
              {leave.status}
            </p>

            <p>
              <b>HOD Reply:</b>{" "}
              {leave.hodReply || "No Reply"}
            </p>

            <button
              onClick={() =>
                updateStatus(
                  leave.id,
                  "Approved"
                )
              }
            >
              Approve
            </button>

            {" "}

            <button
              onClick={() =>
                updateStatus(
                  leave.id,
                  "Rejected"
                )
              }
            >
              Reject
            </button>

            {" "}

            <button
              onClick={() =>
                addReply(leave.id)
              }
            >
              Reply
            </button>
          </div>
        ))
      )}

      <br />

      <button
        onClick={() => {
          window.location.href = "/hod";
        }}
      >
        Back To HOD Dashboard
      </button>
    </div>
  );
}

export default LeaveManagement;