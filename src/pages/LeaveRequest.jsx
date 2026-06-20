import { useState } from "react";

function LeaveRequest() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const [leaveType, setLeaveType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");

  const submitLeave = () => {
    if (
      !leaveType ||
      !fromDate ||
      !toDate ||
      !reason
    ) {
      alert("Please fill all fields");
      return;
    }

    const leaves =
      JSON.parse(localStorage.getItem("leaves")) || [];

    leaves.push({
      id: Date.now(),
      student: user.name,
      email: user.email,
      leaveType,
      fromDate,
      toDate,
      reason,
      status: "Pending",
      hodReply: "",
    });

    localStorage.setItem(
      "leaves",
      JSON.stringify(leaves)
    );

    alert("Leave Request Submitted");

    setLeaveType("");
    setFromDate("");
    setToDate("");
    setReason("");

    window.location.reload();
  };

  const myLeaves =
    (JSON.parse(localStorage.getItem("leaves")) || [])
      .filter(
        (leave) => leave.email === user.email
      );

  return (
    <div>
      <h1>Leave Request</h1>

      <select
        value={leaveType}
        onChange={(e) =>
          setLeaveType(e.target.value)
        }
      >
        <option value="">Select Leave</option>
        <option>Medical Leave</option>
        <option>Personal Leave</option>
        <option>Emergency Leave</option>
      </select>

      <br /><br />

      <input
        type="date"
        value={fromDate}
        onChange={(e) =>
          setFromDate(e.target.value)
        }
      />

      <br /><br />

      <input
        type="date"
        value={toDate}
        onChange={(e) =>
          setToDate(e.target.value)
        }
      />

      <br /><br />

      <textarea
        placeholder="Reason"
        value={reason}
        onChange={(e) =>
          setReason(e.target.value)
        }
      />

      <br /><br />

      <button onClick={submitLeave}>
        Submit Leave Request
      </button>

      <button
        onClick={() => {
          window.location.href = "/student";
        }}
        style={{ marginLeft: "10px" }}
      >
        Back
      </button>

      <hr />

      <h2>My Leave Requests</h2>

      {myLeaves.length === 0 ? (
        <p>No Leave Requests Found</p>
      ) : (
        myLeaves.map((leave) => (
          <div key={leave.id}>
            <h3>{leave.leaveType}</h3>

            <p>
              From: {leave.fromDate}
            </p>

            <p>
              To: {leave.toDate}
            </p>

            <p>
              Reason: {leave.reason}
            </p>

            <p>
              Status: {leave.status}
            </p>

            <p>
              <strong>HOD Reply:</strong>{" "}
              {leave.hodReply ||
                "No Reply Yet"}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default LeaveRequest;