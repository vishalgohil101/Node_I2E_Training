import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import AppLayout from "../components/AppLayout";

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [myCourses, setMyCourses] = useState([]);

    const fetchCourses = async () => {
        const query = {
            query: `
          query {
            courses {
              id
              title
              description
              instructor
              isPublic
              maxStudents
              enrolledCount
            }
          }
        `,
        };

        try {
            const response = await api.post("/graphql", query);

            setCourses(response.data.data.courses);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchMyCourses = async () => {
        const query = {
            query: `
          query {
            myCourses {
              id
            }
          }
        `,
        };

        try {
            const response = await api.post("/graphql", query);

            setMyCourses(response.data.data.myCourses);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchCourses();
        fetchMyCourses();
        const eventSource = new EventSource(
            "http://localhost:3000/api/sse/course-updates",
        );

        eventSource.onopen = () => {
            console.log("SSE CONNECTED");
        };

        eventSource.onmessage = (event) => {
            console.log("RAW SSE EVENT:", event.data);

            const data = JSON.parse(event.data);

            /*
          Ignore initial ping
        */

            if (data.connected) {
                return;
            }

            setCourses((prevCourses) =>
                prevCourses.map((course) =>
                    String(course.id) === String(data.courseId)
                        ? {
                              ...course,
                              enrolledCount: data.enrolledCount,
                          }
                        : course,
                ),
            );
        };

        eventSource.onerror = (error) => {
            console.error("SSE ERROR:", error);
        };

        return () => {
            eventSource.close();

            console.log("SSE CLOSED");
        };
    }, []);

    const isSubscribed = (courseId) => {
        return myCourses.some(
            (course) => String(course.id) === String(courseId),
        );
    };

    const subscribeCourse = async (courseId) => {
        const user = JSON.parse(localStorage.getItem("user"));

        const mutation = {
            query: `
          mutation SubscribeCourse(
            $userId: ID!
            $courseId: ID!
          ) {
            subscribeCourse(
              userId: $userId
              courseId: $courseId
            ) {
              success
              message
            }
          }
        `,

            variables: {
                userId: user._id,
                courseId,
            },
        };

        try {
            const response = await api.post("/graphql", mutation);

            if (response.data.errors) {
                alert(response.data.errors[0].message);

                return;
            }
            alert("Subscribed successfully");
            fetchMyCourses();
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <AppLayout>
            <div className="page-container">
                <h1>Courses</h1>
                <div className="courses-grid">
                    {courses.map((course) => (
                        <div key={course.id} className="course-card">
                            <h3>{course.title}</h3>

                            <p>{course.description}</p>

                            <p>Instructor: {course.instructor}</p>

                            <p>
                                Enrolled: {course.enrolledCount}/
                                {course.maxStudents}
                            </p>

                            <button
                                disabled={
                                    isSubscribed(course.id) ||
                                    course.enrolledCount >= course.maxStudents
                                }
                                style={
                                    course.enrolledCount >= course.maxStudents
                                        ? {
                                              backgroundColor: "gray",
                                              cursor: "not-allowed",
                                          }
                                        : {}
                                }
                                className={
                                    isSubscribed(course.id)
                                        ? "subscribed-btn"
                                        : ""
                                }
                                onClick={() => subscribeCourse(course.id)}
                            >
                                {/* Add enrollment full text when enrolled students are greater than or equal maxStudents */}
                                {course.enrolledCount >= course.maxStudents
                                    ? "Course Full"
                                    : isSubscribed(course.id)
                                      ? "Subscribed"
                                      : "Subscribe"}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
};

export default Courses;
