import { useNavigate } from "react-router-dom";
import CreateUser from "./CreateUser";
import { getAllUsers } from "../../service/User.service";

export function CreateUserPage() {
    const navigate = useNavigate();

    return (
        <CreateUser
            onSuccess={() => {
                navigate("/dashboard/users");
            }}
            onCancel={() => {
                navigate("/dashboard/users");
            }}
        />
    );
}