import { useEffect, useState } from "react";

import AppLayout from "../components/AppLayout";

import api from "../api/axios";

import { getUser } from "../utils/auth";

const AdminDashboard = () => {
    const user = getUser();

    const [report, setReport] = useState([]);
    const [loading, setLoading] = useState(false);
    const [dailyStats, setDailyStats] = useState([]);

    const fetchReport = async () => {
        setLoading(true);

        const query = {
            query: `
        query {
          loginReport {
            userId
            firstName
            lastName
            email
            userType
            ipAddress
            totalLogins
            lastLogin
          }
        }
      `,
        };

        try {
            const response = await api.post("/graphql", query);

            setReport(response.data.data.loginReport);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchDailyStatistics = async () => {
        const query = {
            query: `
        query {
          dailyStatistics {
            date
            totalLogins
            studentLogins
            adminLogins
          }
        }
      `,
        };

        try {
            const response = await api.post("/graphql", query);

            setDailyStats(response.data.data.dailyStatistics);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchReport();
        fetchDailyStatistics();
    }, []);

    const admins = report.filter((user) => user.userType === "admin");
    const students = report.filter((user) => user.userType === "student");

    const renderTable = (users) => {
        return (
            <div className="report-table-container">
                <table className="report-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>User Type</th>
                            <th>IP Address</th>
                            <th>Total Logins</th>
                            <th>Last Login</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((item) => (
                            <tr key={item.userId}>
                                <td>
                                    {item.firstName} {item.lastName}
                                </td>
                                <td>{item.email}</td>
                                <td>{item.userType}</td>
                                <td>{item.ipAddress}</td>
                                <td>{item.totalLogins}</td>
                                <td>{item.lastLogin}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <AppLayout>
            <div className="page-container">
                <h1>Admin Dashboard</h1>

                <div className="dashboard-header">
                    <div>
                        <h2>Welcome {user?.firstName}</h2>
                    </div>

                    <button className="refresh-btn" onClick={fetchReport}>
                        {loading ? "Refreshing..." : "Refresh Report"}
                    </button>
                </div>
                <h2>Daily Statistics</h2>
                <div className="report-table-container">
                    <table className="report-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Total Logins</th>
                                <th>Student Logins</th>
                                <th>Admin Logins</th>
                            </tr>
                        </thead>

                        <tbody>
                            {dailyStats.map((item) => (
                                <tr key={item.date}>
                                    <td>{item.date}</td>
                                    <td>{item.totalLogins}</td>
                                    <td>{item.studentLogins}</td>
                                    <td>{item.adminLogins}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2>Admin Login Report</h2>

                {renderTable(admins)}

                <h2>Student Login Report</h2>

                {renderTable(students)}
            </div>
        </AppLayout>
    );
};

export default AdminDashboard;
