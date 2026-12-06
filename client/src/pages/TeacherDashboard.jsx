import { useEffect, useState } from "react";
import "./TeacherDashboard.css";

function TeacherDashboard ({ classCode, teacherId, onLogout }) {

    const [studentProgress, setStudentProgress] = useState([]);

    useEffect(() => {
        async function fetchProgress() {
            try {
                const response = await fetch(
                    `http://localhost:3000/api/progress/teacher/${teacherId}`
                );
                
                const data = await response.json();

                if (response.ok) {
                    console.log("PROGRESS RECIEVED BY DASHBOARD:", data);
                    setStudentProgress(data);
                } else {
                    console.error("Unable to load progress:", data.message);
                }
            } catch (error) {
                console.error("Error fetching progress:", error);
            }
        }

        if (teacherId) {
            fetchProgress();
        }
    }, [teacherId]);

    return (
        <div className="teacher-dashboard">
          <aside className="teacher-sidebar">
            <h2>HISTORY QUEST</h2>
            <p className="sidebar-label">TEACHER PORTAL</p>

            <nav>
                <button className="sidebar-button active">
                    Dashboard
                </button>

                <button className="sidebar-button">
                    My Students
                </button>

                <button className="sidebar-button">
                    Settings
                </button>
            </nav>

            <button className="logout-button" onClick={onLogout}>
                Log Out
            </button>
          </aside>

          <main className="teacher-main">
            <header className="teacher-header">
                <p>TEACHER DASHBOARD</p>
                <h1>Welcome to History Quest!</h1>
                <p>Manage your classroom and track your students' progress.</p>
            </header>

            <section className="teacher-class-card">
                <h2>Your Classroom</h2>
                <p>Class Code</p>
                <h3>{classCode}</h3>
                <p>Share this code with your students so they can join your class.</p>
            </section>

            <section className="students-section">
                <div>
                    <h3>My Students</h3>
                    {studentProgress.length === 0 ? (
                        <p>No mini-game attempts yet.</p>
                    ) : (
                        <p>{studentProgress.length} mini-game attempts recorded.</p>
                    )}

                    {studentProgress.map((attempt) => (
                        <div key={attempt._id} className="student-progress-row">
                            <p>Student: {attempt.studentId?.username || "Unknown"}</p>
                            <p>Game: {attempt.game}</p>
                            <p>Score: {attempt.score}/10</p>
                            <p>Result: {attempt.passed ? "Passed" : "Failed"}</p>
                            <p>
                                Date: {new Date(attempt.attemptedAt).toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
          </main>
        </div>
    );
}

export default TeacherDashboard;