import { useState } from "react";

interface AuthProps {
    onLogin: (email: string, password: string) => void;
}

function App({ onLogin }: AuthProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <div>
            <h1>Login</h1>

            <form onSubmit={(e) => { e.preventDefault();
                onLogin(email, password);
            }}>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default App;