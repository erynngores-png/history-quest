import "./Auth.css";

function AccountChoice ({ onSelectedRole, onBack }) {
    return (
        <main className="auth-page">
            <h1 className="auth-title">Welcome to History Quest</h1>
            <div className="auth-options">
                <button onClick={() => onSelectedRole("student")}>Student</button>
                <button onClick={() => onSelectedRole("teacher")}>Teacher</button>
                <button 
                    onClick={onBack}>
                    Return to Welcome Screen
                </button>
            </div>
        </main>
    )
}

export default AccountChoice;