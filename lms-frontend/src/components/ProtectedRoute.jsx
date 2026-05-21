import { Navigate } from "react-router-dom";

import { getUser, isAuthenticated } from "../utils/auth";

const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated()) {
        return <Navigate to="/" />;
    }

    const user = getUser();

    const currentPath = window.location.pathname;

    if (currentPath.includes("admin") && user?.userType !== "admin") {
        return <Navigate to="/" />;
    }

    if (currentPath.includes("student") && user?.userType !== "student") {
        return <Navigate to="/" />;
    }

    return children;
};

export default ProtectedRoute;
