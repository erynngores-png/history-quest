import "./Auth.css";

function TeacherRegistration ({onChooseAction, onBack}) {
    return(
        <main className="auth-page">
            <h1 className="auth-title">Teacher Login</h1>
            <div className="auth-options">
                <button onClick={() => onChooseAction("login")}>Login</button>
                <button onClick={() => onChooseAction("register")}>Create an Account</button>
                <button onClick={() => onBack("back")}>Back</button>
            </div>
        </main>
    )
}

export default TeacherRegistration;