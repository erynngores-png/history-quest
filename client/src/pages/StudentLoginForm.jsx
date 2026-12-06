import { useState } from "react";
import "./Auth.css";

function StudentLoginForm ({onLogin}) {
    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    
    return (
        <main className="auth-page">
            <h1 className="auth-title">Student Login</h1>
                <form className="auth-form" onSubmit={async (event) => {
                    event.preventDefault();
                
                    try {
                        const response = await fetch("http://localhost:3000/api/auth/login", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                username,
                                password,
                                role: "student"
                            })
                        });

                        const data = await response.json();

                        if (response.ok) {
                            console.log("LOGIN RESPONSE:", data);
                            onLogin(data);
                        } else {
                            alert(data.message);
                        }
                    } catch (error) {
                        alert("Unable to connect to the server.");
                    }
                }}>
                <label>Enter your Username:
                    <input 
                        type="text"
                        required
                        value={username}
                        onChange={(event) => setUsername(event.target.value)} 
                    />
                </label>
                <label>Enter your Password:
                    <input 
                        type="password"
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                </label>
                <button type="submit">Login</button>
            </form>

        </main>
    )
}

export default StudentLoginForm;
