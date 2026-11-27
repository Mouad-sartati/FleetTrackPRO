
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAllUsers } from "../../service/User.service";
import type { User } from "../../types/user";

import UsersList from "../../components/dashboard/UsersList";
import "../../style/admin-pages.css";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function fetchUsers() {
      try {
        const data = await getAllUsers();

        if (active) {
          setUsers(data);
        }
      } catch (err) {
        console.error(err);

        if (active) {
          setError("Unable to load users.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <h1>Gestion des utilisateurs</h1>
          <p>Manage users and their permissions.</p>
        </div>

        <button
          className="admin-primary-btn"
          onClick={() => navigate("/dashboard/users/create")}
        >
          + Create User
        </button>
      </div>

      {loading && <p>Loading users...</p>}

      {!loading && error && (
        <p className="admin-error">{error}</p>
      )}

      {!loading && !error && (
        <UsersList
          users={users}
          onEdit={(user) =>
            navigate(`/dashboard/users/edit/${user._id}`)
          }
        />
      )}
    </div>
  );
}
