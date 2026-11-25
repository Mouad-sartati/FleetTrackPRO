import { jwtDecode } from "jwt-decode";
import type { logindata } from "../components/Login"

export async function LoginService(logindata:logindata
){
const response = await fetch('http://localhost:3000/api/v1/auth/Login',{
    method :"POST",
    body:JSON.stringify({data:logindata}),
    headers: {
    "Content-Type": "application/json"
}
})


const result = await response.json();


if (typeof result.token !== "string") {
  throw new Error(result.message);
}

const decoded = jwtDecode(result.token);
console.log("Decoded:", decoded);
 localStorage.setItem("token", result.token);

  // Store role
  localStorage.setItem("role", decoded.role);

  console.log("Token:", result.token);
  console.log("Role:", decoded.role);
return result;
}