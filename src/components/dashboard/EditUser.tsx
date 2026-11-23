
import UserForm from "./UserForm";
import type { User, UserFormData } from "../../types/user";
import { updateUser } from "../../service/User.service";

interface Props {
    user: User;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function EditUser({ user, onSuccess, onCancel }: Props) {
    async function handleUpdate(data: UserFormData) {
        await updateUser(user._id, data);
        onSuccess();
    }

    return (
        <UserForm
            user={user}
            onSubmit={handleUpdate}
            onCancel={onCancel}
        />
    );
}
