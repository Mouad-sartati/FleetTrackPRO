import {validatesignup} from "../validation/ValidionSignup";
import { SignupService } from "../service/Signup.service";
export interface User {
    firstname: string;
    lastname: string;
    email: string;
    password: string;
}
export default function Signup() {
  async  function handSumbit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const formdata = e.currentTarget;
        const data = new FormData(formdata);


        const resulta = validatesignup(data);
        if (resulta.valid) {
          const r = await SignupService(resulta.data);
          console.log(r

          )
        }
        else {
            return console.log(resulta.message)
        }

    }

    return (
        
<form className="register-form" onSubmit={handSumbit}>
    <h2>Create Account</h2>
    <p className="form-subtitle">Join us today. It only takes a minute.</p>

    <div className="form-group">
        <label>First Name</label>
        <input type="text" name="firstname" placeholder="Enter your first name" />
    </div>

    <div className="form-group">
        <label>Last Name</label>
        <input type="text" name="lastname" placeholder="Enter your last name" />
    </div>

    <div className="form-group">
        <label>Email Address</label>
        <input type="email" name="email" placeholder="example@email.com" />
    </div>

    <div className="form-group">
        <label>Password</label>
        <input type="password" name="password" placeholder="Enter your password" />
    </div>

    <button type="submit">Create Account →</button>

    <p className="form-footer">
        Already have an account? <a href="#">Sign in</a>
    </p>
</form>

    )
}