import "./TeacherDashboard.css";

function TeacherDashboard ({ classCode, onLogout }) {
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
                    History Quests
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

            <section className="teacher-stats">
                <div className="teacher-stat-card">
                    <h3>Total Students</h3>
                    <p>0</p>
                </div>

                <div className="teacher-stat-card">
                    <h3>Quests Completed</h3>
                    <p>0</p>
                </div>
            </section>

            <section className="students-section">
                <div>
                    <h3>My Students</h3>
                    <p>Your students will appear here once they join your class.</p>
                </div>
            </section>

            <section className="quests-section">
                <h2>History Quests</h2>
                <p>Your classroom quests will appear here.</p>
            </section>
          </main>
        </div>
    );
}

export default TeacherDashboard;