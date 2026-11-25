
import { jwtDecode } from "jwt-decode";
import type { logindata } from "../components/Login";

interface TokenPayload {
    id: string;
    role: string;
}

export async function LoginService(logindata: logindata) {

    const response = await fetch(
        "http://localhost:3000/api/v1/auth/singup",
        {
            method: "POST",
            body: JSON.stringify(logindata),
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    const result = await response.json();

    console.log("Backend response:", result);

    if (!response.ok) {
        throw new Error(result.message || "Login failed");
    }

    if (typeof result.token !== "string") {
        throw new Error("Token is missing from backend response");
    }

    const decoded = jwtDecode<TokenPayload>(result.token);

    console.log("Decoded:", decoded);

    return result;
}
