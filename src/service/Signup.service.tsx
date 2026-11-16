import type { User } from "../components/Signup";

export async function SignupService(userdata:User){
const respone = await fetch('http://localhost:3000/api/auth/signup',{
    method :"POST",
    body:JSON.stringify({data:userdata}),
    headers: {
    "Content-Type": "application/json"
}
})

const resulta = await respone.json()
return resulta
}