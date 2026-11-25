import { useState, useEffect } from "react";
import type { UserFormData } from "../../types/user";
import { findUsebyID, updateUser } from "../../service/User.service";
import "../../style/CreateUser.css";
import { useParams, useNavigate } from "react-router-dom";

export default function EditUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState<UserFormData>({
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        role: "",
        status: "",
    });

    useEffect(() => {
        async function fetchUser() {
            if (!id) return;
             console.log(id)
            const data = await findUsebyID(id);
             const user =data.data;
            setFormData({
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                password: "",
                role: user.role,
                status: user.status,
            });
        }

        fetchUser();
    }, [id]);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!id) return;

        const result = await updateUser(id, formData);

       

        navigate("/dashboard/admin");
    }

    return (
        <div className="create-user">
            <h1>Edit User</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="firstname">First Name</label>
                    <input
                        type="text"
                        id="firstname"
                        name="firstname"
                        value={formData.firstname}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="lastname">Last Name</label>
                    <input
                        type="text"
                        id="lastname"
                        name="lastname"
                        value={formData.lastname}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="role">Role</label>
                    <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Role</option>
                        <option value="admin">Admin</option>
                        <option value="chauffeur">Chauffeur</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="status">Status</label>
                    <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Status</option>
                        <option value="active">Active</option>
                        <option value="suspended">Suspended</option>
                    </select>
                </div>

                <button type="submit">Update User</button>

                <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}