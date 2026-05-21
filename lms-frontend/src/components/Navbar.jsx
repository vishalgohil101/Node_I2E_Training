import { useNavigate, useLocation } from "react-router-dom";

import { logout, getUser } from "../utils/auth";

const Navbar = () => {
    const navigate = useNavigate();

    const location = useLocation();

    const user = getUser();

    const handleLogout = () => {
        logout();

        navigate("/");
    };

    const isCoursesPage = location.pathname === "/courses";

    const handleNavigation = () => {
        if (isCoursesPage) {
            if (user?.userType === "admin") {
                navigate("/admin-dashboard");
            } else {
                navigate("/student-dashboard");
            }
        } else {
            navigate("/courses");
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <h2>LMS Portal</h2>
            </div>

            <div className="navbar-right">
                <button onClick={handleNavigation}>
                    {isCoursesPage ? "Dashboard" : "Courses"}
                </button>

                <span>Welcome, {user?.firstName}</span>

                <button onClick={handleLogout}>Logout</button>
            </div>
        </nav>
    );
};

export default Navbar;
