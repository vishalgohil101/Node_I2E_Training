import { useEffect, useState } from "react";

import AppLayout from "../components/AppLayout";

import { getUser } from "../utils/auth";

import api from "../api/axios";

const StudentDashboard = () => {
    const user = getUser();

    const [courses, setCourses] = useState([]);

    const fetchMyCourses = async () => {
        const query = {
            query: `
            query {
              myCourses {
                id
                title
                description
                instructor
                enrolledCount
                maxStudents
              }
            }
          `,
        };

        try {
            const response = await api.post("/graphql", query);

            setCourses(response.data.data.myCourses);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchMyCourses();
    }, []);

    return (
        <AppLayout>
            <div className="page-container">
                <div className="hero-section">
                    <h1>Student Dashboard</h1>

                    <h2>Welcome {user?.firstName}</h2>
                </div>

                <h2>My Courses</h2>

                <div className="courses-grid">
                    {courses.length === 0 ? (
                        <p>No enrolled courses</p>
                    ) : (
                        courses.map((course) => (
                            <div key={course.id} className="course-card">
                                <h3>{course.title}</h3>

                                <p>{course.description}</p>

                                <p>Instructor: {course.instructor}</p>

                                <p>
                                    Enrolled: {course.enrolledCount}/
                                    {course.maxStudents}
                                </p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </AppLayout>
    );
};

export default StudentDashboard;
