import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // HOD Login
    if (
      email.trim() === "Manujula@dsatm.com" &&
      password === "dsatm"
    ) {
      alert("HOD Login Successful");
      navigate("/hod");
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.email === email.trim() &&
        u.password === password
    );

    if (!user) {
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    alert("Login Successful");
    navigate("/student");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1> CampusVoice</h1>

        <p className="subtitle">
       
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>

        <div className="register-link">
          <Link to="/register">
            New Userc? Register Here
          </Link>
        </div>

        <div className="hod-box">
          <h3>HOD Login</h3>

          <p>
            <strong>Email:</strong>
            {" "}
            Manujula@dsatm.com
          </p>

          <p>
            <strong>Password:</strong>
            {" "}
            dsatm
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;