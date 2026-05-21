import { useEffect, useState } from "react";

import api from "../api/axios";

import PublicNavbar from "../components/PublicNavbar";

const Home = () => {
    const [courses, setCourses] = useState([]);

    const fetchCourses = async () => {
        const query = {
            query: `
          query {
            courses {
              id
              title
              description
              instructor
              maxStudents
              enrolledCount
              isPublic
            }
          }
        `,
        };

        try {
            const response = await api.post("/graphql", query);

            /*
                  Only public courses
                */

            const publicCourses = response.data.data.courses.filter(
                (course) => course.isPublic,
            );

            setCourses(publicCourses);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    return (
        <>
            <PublicNavbar />

            <div className="hero-section">
                <h1>Welcome to LMS Portal</h1>

                <p>Learn modern technologies with industry-ready courses.</p>
            </div>

            <div className="page-container">
                <h2>Public Courses</h2>

                <div className="courses-grid">
                    {courses.map((course) => (
                        <div key={course.id} className="course-card">
                            <h3>{course.title}</h3>

                            <p>{course.description}</p>

                            <p>Instructor: {course.instructor}</p>

                            <button> Start Learning..
                                {/* Enrolled: {course.enrolledCount}/
                                {course.maxStudents} */}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Home;
