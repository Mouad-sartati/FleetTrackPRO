import type { logindata } from "../components/Login"
import type { User } from "../components/Signup"

export  function validatesignup(data: FormData) {

    const firstname = data.get("firstname")
    const lastname = data.get("lastname")
    const email = data.get("email")
    const password = data.get("password")

if (typeof firstname !== "string" || firstname.trim() === "") {
    return {
        valid: false,
        message: "firtname is required"
    }
}
if (typeof email !== "string" || email.trim() === "") {
    return {
        valid: false,
        message: "email is required"
    }
}
if (typeof lastname !== "string" || lastname.trim() === "") {
    return {
        valid: false,
        message: "last is required"
    }
}
if (typeof password !== "string" || password.trim() === "") {
    return {
        valid: false,
        message: "password is required"
    }
}
const userdata: User = {
    firstname: firstname,
    lastname: lastname,
    email: email,
    password: password
}

return {
    valid: true,
    message: "vald",
    data: userdata
}
}

export function validateLogin(data:logindata){

if (typeof data.email !== "string" || data.email.trim() === "") {
    return {
        valid: false,
        message: "email is required"
    }
}
if (typeof data.password !== "string" || data.password.trim() === "") {
    return {
        valid: false,
        message: "password is required"
    }
}
return{
        valid: true,
        message: "password is required",
        data:data
    }
}