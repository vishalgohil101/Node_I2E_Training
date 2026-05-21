import { Link } from "react-router-dom";

const PublicNavbar = ({ page }) => {
    return (
        <nav className="navbar">
            <div className="navbar-left">
                <Link
                    to={"/"}
                    style={{ fontSize: 30, color: "#111", fontWeight: "bold" }}
                >
                    LMS Portal
                </Link>
            </div>

            <div className="navbar-right">
                {page !== "login" && (
                    <Link to="/login">
                        <button>Login</button>
                    </Link>
                )}
                {page !== "register" && (
                    <Link to="/register">
                        <button>Register</button>
                    </Link>
                )}
                {/* <Link to="/login">
                    <button>Login</button>
                </Link>

                <Link to="/register">
                    <button>Register</button>
                </Link> */}
            </div>
        </nav>
    );
};

export default PublicNavbar;
