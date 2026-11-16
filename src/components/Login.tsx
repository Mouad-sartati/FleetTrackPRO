import { useState } from "react"
import { validateLogin } from "../validation/ValidionSignup";
import { LoginService } from "../service/Login.service";
import "../style/login.css"
import { jwtDecode } from "jwt-decode";
interface TokenPayload {
    id: string;
    role: string;
}
export interface logindata {
    email: string;
    password: string;

}

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    async function handSumbit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const data: { email: string, password: string } = {
            email: email,
            password: password
        }
        const resulta = validateLogin(data)
        if (resulta.valid) {
            const respone = await LoginService(resulta.data)
            
           

        } else {
            console.log(resulta)
        }

        
    }
    return (
            
<div className="login-container">
    <form className="login-form" onSubmit={handSumbit}>
        <h2>Welcome Back 👋</h2>
        <p className="subtitle">Login to your account</p>

        <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
                id="email"
                type="email"
                name="email"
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
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
            />
        </div>

        <button type="submit">Login →</button>

        <p className="login-footer">
            Don't have an account? <a href="#">Sign up</a>
        </p>
    </form>
</div>

        )}