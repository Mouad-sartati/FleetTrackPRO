import { useState } from "react";
import { validateLogin } from "../validation/ValidionSignup";
import { LoginService } from "../service/Login.service";
import { useNavigate } from "react-router-dom";
import "../style/login.css";



export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handSumbit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        const data = { email, password };
        const resulta = validateLogin(data);

        if (!resulta.valid) {
            setError(resulta.message);
            return;
        }

        try {
            setLoading(true);

            const response = await LoginService(resulta.data);

            console.log("Login response:", response);
            if (response.user.role == "chauffeur") {
                navigate("/dashboard/chauffeur");
            } else if (response.user.role == "admin") {
                navigate("/dashboard/admin")
            }



        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handSumbit}>
                <h2>Welcome Back 👋</h2>
                <p className="subtitle">Login to your account</p>

                {error && <p className="error">{error}</p>}

                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@gmail.com"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login →"}
                </button>
            </form>
        </div>
    );
}
