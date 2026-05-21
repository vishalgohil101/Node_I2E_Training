import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../api/axios";
import "../styles/auth.css";
import PublicNavbar from "../components/PublicNavbar";

const Register = () => {
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        address: "",
        contactNumber: "",
        email: "",
        password: "",
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccessMessage("");

        const mutation = {
            query: `
      mutation RegisterStudent(
        $firstName: String!
        $lastName: String!
        $dateOfBirth: String!
        $address: String!
        $contactNumber: String!
        $email: String!
        $password: String!
      ) {
        registerStudent(
          firstName: $firstName
          lastName: $lastName
          dateOfBirth: $dateOfBirth
          address: $address
          contactNumber: $contactNumber
          email: $email
          password: $password
          ) {
          id
          email
          userType
        }
      }
    `,

            variables: formData,
        };

        try {
            const res = await api.post("/graphql", mutation);

            /*
      GraphQL errors come inside
      res.data.errors
    */
            if (res.data.errors?.length) {
                throw new Error(res.data.errors[0].message);
            }

            /*
      Verify actual response data exists
    */
            if (!res.data.data?.registerStudent) {
                throw new Error("Registration failed");
            }

            setSuccessMessage(
                "Registration successful. Redirecting to login in 5 seconds...",
            );

            setTimeout(() => {
                navigate("/");
            }, 3000);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    error.message ||
                    "Registration failed",
            );
        }
    };

    return (
        <>
            <PublicNavbar page={"register"} />
            <div className="auth-container">
                <h1>Register</h1>

                <form onSubmit={handleSubmit}>
                    <input
                        name="firstName"
                        placeholder="First Name"
                        onChange={handleChange}
                        required
                    />
                    <br />
                    <input
                        name="lastName"
                        placeholder="Last Name"
                        onChange={handleChange}
                        required
                    />
                    <br />
                    <input
                        type="date"
                        name="dateOfBirth"
                        onChange={handleChange}
                        required
                    />
                    <br />
                    <input
                        name="address"
                        placeholder="Address"
                        onChange={handleChange}
                        required
                    />
                    <br />
                    <input
                        name="contactNumber"
                        placeholder="Contact Number"
                        onChange={handleChange}
                        required
                    />
                    <br />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        required
                    />
                    <br />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        onChange={handleChange}
                        required
                    />
                    <br />
                    <button type="submit">Register</button>
                    <div className="auth-link">
                        <Link to="/login">Already have account?</Link>
                    </div>
                </form>

                {error && <p className="error-message">{error}</p>}

                {successMessage && (
                    <p className="success-message">{successMessage}</p>
                )}
            </div>
        </>
    );
};

export default Register;
