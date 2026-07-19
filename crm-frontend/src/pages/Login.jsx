import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/profileService";
import "./Login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Login Function
  const handleLogin = async () => {

  try {

    const response = await api.post("/auth/login", {
      email,
      password,
    });

    // console.log("Login Successful");
    // console.log(response.data);
    console.log("Entire Response:", response);
console.log("Response Data:", response.data);
//console.log("Token:", response.data.token);

   // Save JWT Token
localStorage.setItem("token", response.data);

// Get Logged-in User
const profileResponse = await getProfile();

console.log("Profile Response:", profileResponse);
console.log("Profile Data:", profileResponse.data);

// Save User Details
localStorage.setItem(
    "user",
    JSON.stringify(profileResponse.data)
);
console.log(
    "Saved User:",
    localStorage.getItem("user")
);

navigate("/dashboard");

    // alert("Login Successful");

  } catch (error) {

    console.error("Login Failed");
    console.error(error);

    const message =
    error.response?.data?.message ||
    "Login Failed";

alert(message);

}

};

return (

<div className="container-fluid vh-100 p-0">

    <div className="row g-0 h-100">

        {/* LEFT SIDE */}

        <div
            className="col-lg-6 d-none d-lg-flex flex-column justify-content-center text-white p-5"
            style={{
    background:
        "linear-gradient(135deg,#0f172a,#1e3a8a)"
}}
        >

            {/* <div className="px-5">

                <h1 className="display-3 fw-bold mb-3">

                    CRM System

                </h1>

                <p className="lead mb-5">

                    Customer Relationship Management

                </p>

                <div className="fs-5">

                    <p>

                        <i className="bi bi-check-circle-fill me-3"></i>

                        Manage Customers

                    </p>

                    <p>

                        <i className="bi bi-check-circle-fill me-3"></i>

                        Track Leads

                    </p>

                    <p>

                        <i className="bi bi-check-circle-fill me-3"></i>

                        Manage Opportunities

                    </p>

                    <p>

                        <i className="bi bi-check-circle-fill me-3"></i>

                        Organize Tasks

                    </p>

                    <p>

                        <i className="bi bi-check-circle-fill me-3"></i>

                        Role Based Access Control

                    </p>

                </div>

            </div> */}
            <div className="px-5">

    <div className="mb-5">

        <i
            className="bi bi-kanban-fill"
            style={{
                fontSize: "80px",
                color: "#60a5fa"
            }}
        ></i>

    </div>

    <h1 className="display-4 fw-bold mb-3">

        CRM System

    </h1>

    <p
        className="mb-5"
        style={{
            color: "#cbd5e1",
            fontSize: "20px"
        }}
    >
        Manage your customers, leads, opportunities and tasks
from one secure platform.
    </p>

    <div className="row g-4">

        <div className="col-12">

            <div className="bg-white bg-opacity-10 rounded-4 p-3 feature-card">

                <i className="bi bi-people-fill fs-3 me-3"></i>

                <strong>Customer Management</strong>

                <div
                    className="small mt-2"
                    style={{ color: "#cbd5e1" }}
                >
                    Manage customer information efficiently.
                </div>

            </div>

        </div>

        <div className="col-12">

            <div className="bg-white bg-opacity-10 rounded-4 p-3 feature-card">

                <i className="bi bi-graph-up-arrow fs-3 me-3"></i>

                <strong>Sales Pipeline</strong>

                <div
                    className="small mt-2"
                    style={{ color: "#cbd5e1" }}
                >
                    Track leads and opportunities.
                </div>

            </div>

        </div>

        <div className="col-12">

            <div className="bg-white bg-opacity-10 rounded-4 p-3 feature-card">

                <i className="bi bi-check2-square fs-3 me-3"></i>

                <strong>Task Management</strong>

                <div
                    className="small mt-2"
                    style={{ color: "#cbd5e1" }}
                >
                    Organize and complete daily work.
                </div>

            </div>

        </div>

    </div>

</div>

        </div>

        {/* RIGHT SIDE */}

        <div
           className="col-lg-6 d-flex justify-content-center align-items-center"
style={{
    background: "linear-gradient(180deg,#f8fbff,#eef3fb)"
}}
        >

            <div
                className="card border-0 rounded-4 login-card"
                style={{
    width:"530px",
    padding:"50px",
    boxShadow:"0 15px 40px rgba(0,0,0,.08)"
}}
            >
                <div className="text-center mb-4">

    <i
        className="bi bi-shield-lock-fill text-primary"
        style={{ fontSize: "65px",color:"#2563eb" }}
    ></i>

    <h2 className="fw-bold display-6 mt-3">
        Welcome Back
    </h2>

    <p className="text-muted">
        Sign in to continue managing your business.
    </p>
    <hr className="my-4" />

</div>

<div className="mb-3">

    <input
        type="email"
        className="form-control form-control-lg"
        placeholder="Email Address"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
    />

</div>

<div className="mb-4">

    <div className="input-group input-group-lg">

        <input
            type={showPassword ? "text" : "password"}
            className="form-control"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />

        <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => setShowPassword(!showPassword)}
        >

            <i
                className={`bi ${
                    showPassword
                        ? "bi-eye-slash-fill"
                        : "bi-eye-fill"
                }`}
            ></i>

        </button>

    </div>

</div>

<button
    className="btn btn-primary btn-lg w-100 rounded-pill py-3"
    onClick={handleLogin}
>
    <i className="bi bi-box-arrow-in-right me-2"></i>
    Sign In
</button>

<p className="text-center text-muted mt-4 mb-0">

    Secure Login • JWT Authentication

</p>
<p className="text-center text-muted small mt-2">

    CRM System v1.0

</p>
            </div>

        </div>

    </div>

</div>

);



}

export default Login;