import { jwtDecode } from "jwt-decode";
import type { logindata } from "../components/Login"

export async function LoginService(logindata:logindata
){
const response = await fetch('http://localhost:3000/api/auth/Login',{
    method :"POST",
    body:JSON.stringify({data:logindata}),
    headers: {
    "Content-Type": "application/json"
}
})


const result = await response.json();

console.log("FULL RESPONSE:", result);
console.log("TOKEN:", result.token);
console.log("TOKEN TYPE:", typeof result.token);

if (typeof result.token !== "string") {
  throw new Error("Token is missing from backend response");
}

const decoded = jwtDecode(result.token);
console.log("Decoded:", decoded);

return result;
}