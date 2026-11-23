
import { useState } from "react";
import type { FormEvent } from "react";
import type { User, UserFormData } from "../../types/user";

interface Props {
    user?: User;
    onSubmit: (data: UserFormData) => Promise<void>;
    onCancel: () => void;
}

export default function UserForm({ user, onSubmit, onCancel }: Props) {
    const [firstname, setFirstname] = useState(user?.firstname ?? "");
    const [lastname, setLastname] = useState(user?.lastname ?? "");
    const [email, setEmail] = useState(user?.email ?? "");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState(user?.role ?? "user");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        const data: UserFormData = {
            firstname,
            lastname,
            email,
            password,
            role
        };

        if (user && !password.trim()) {
            delete data.password;
        }

        try {
            setLoading(true);
            await onSubmit(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="user-form">
            <h2>{user ? "Edit User" : "Create User"}</h2>

            {error && <p className="error">{error}</p>}

            <input
                placeholder="Firstname"
                value={firstname}
                onChange={e => setFirstname(e.target.value)}
                required
            />

            <input
                placeholder="Lastname"
                value={lastname}
                onChange={e => setLastname(e.target.value)}
                required
            />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
            />

            <input
                type="password"
                placeholder={user ? "New password (optional)" : "Password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required={!user}
            />

            <select value={role} onChange={e => setRole(e.target.value)}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </select>

            <div className="form-actions">
                <button type="submit" disabled={loading}>
                    {loading ? "Saving..." : user ? "Update User" : "Create User"}
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
}
