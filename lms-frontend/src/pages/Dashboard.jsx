import Navbar from "../components/Navbar";

import { getUser } from "../utils/auth";

import "../styles/auth.css";

const Dashboard = () => {
    const user = getUser();

    return (
        <div style={{ width: "98vw" }}>
            <Navbar />

            <div className="dashboard-container">
                <h1>Dashboard</h1>

                <h2>Welcome {user?.firstName}</h2>
                {user.userType === "admin" && <h1>You have admin access.</h1>}
                <p>User Type: {user?.userType}</p>
            </div>
        </div>
    );
};

export default Dashboard;
