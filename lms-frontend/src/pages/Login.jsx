import { useEffect, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";

import { isAuthenticated } from "../utils/auth";

import "../styles/auth.css";
import PublicNavbar from "../components/PublicNavbar";

const Login = () => {
    const navigate = useNavigate();
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        userType: "student",
    });

    useEffect(() => {
        if (isAuthenticated()) {
            if (user?.userType === "admin") {
                navigate("/admin-dashboard");
            } else if (user?.userType === "student") {
                navigate("/student-dashboard");
            } else {
                navigate("/login");
            }
        }
    }, [navigate]);

    const handleChange = (e) => {
        setFormData({
            ...formData,

            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        try {
            const response = await api.post("/api/auth/login", formData);
            localStorage.setItem("token", response.data.data.token);

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.data.user),
            );

            const user = response.data.data.user;

            if (user.userType === "admin") {
                navigate("/admin-dashboard");
            } else {
                navigate("/student-dashboard");
            }
        } catch (error) {
            setError(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <>
            <PublicNavbar page={"login"} />
            <div className="auth-container">
                <h1>Login</h1>

                {error && <p className="error-message">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        onChange={handleChange}
                        required
                    />

                    <select name="userType" onChange={handleChange} required>
                        <option value="student">Student</option>

                        <option value="admin">Admin</option>
                    </select>

                    <button type="submit">Login</button>
                </form>

                <div className="auth-link">
                    <Link to="/register">Create account</Link>
                </div>
            </div>
        </>
    );
};

export default Login;
