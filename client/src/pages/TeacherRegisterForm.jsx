import { useState } from "react";
import "./Auth.css";

function TeacherRegisterForm ({ onRegister }) {
    const[email, setEmail] = useState("");
    const[newPassword, setNewPassword] = useState("");
    
    return (
        <main className="auth-page">
            <h1 className="auth-title">Enter your Email and Create a Password</h1>
             <form className="auth-form" onSubmit={async (event) => {
                event.preventDefault();
                const response = await fetch("http://localhost:3000/api/auth/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password: newPassword,
                        role: "teacher"
                    })
                });

                const data = await response.json();

                if (response.ok) {
                    onRegister(data.teacherClassCode);
                } else {
                    alert(data.message);
                }
             }}>
                <label>Enter your Email :
                    <input 
                        type="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)} 
                    />
                </label>
                <label>Create your Password:
                    <input 
                        type="password"
                        required
                        minLength={8}
                        pattern="(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}"
                        title="Password must have at least 8 characters, one number, and one special character."
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                    />
                </label>
                
                <button type="submit">Register</button>
            </form>

        </main>
    );
}

export default TeacherRegisterForm;