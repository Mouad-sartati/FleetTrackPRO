import { useEffect, useState } from "react";
import { getAllUsers } from "../../service/User.service";
import type { User } from "../../types/user";
import UsersList from "./UsersList";
import "../../style/dashboard.css";
import { useNavigate } from "react-router-dom";
import CamionList from "./CamionList";
import { getAllCamions } from "../../service/CamionService";
import type { camions } from "../../types/Camion";
import { logout } from "../../service/logout.service";

export function DashboardAdmin() {
  const [camions, setCamions] = useState<camions[]>([]);

  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();

  async function fetchUsers() {
    const data = await getAllUsers();
    setUsers(data);
  }

  async function fetchCamions() {
    const data = await getAllCamions();
    console.log(data.data);
    setCamions(data.data);
  }

  useEffect(() => {
    fetchUsers();
    fetchCamions();
  }, []);
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>

        <button onClick={() => navigate("/dashboard/users/create")}>
          + Create User
        </button>
        <button
            className="logout-btn"
            onClick={logout}
        >
            Logout
        </button>
      </header>

      <UsersList
        users={users}
        onEdit={(user) => {
          navigate(`/dashboard/users/edit/${user._id}`);
        }}
      />
      <CamionList camions={camions} />
      <button onClick={() => navigate("/dashboard/camion/create")}>
        + Create Camions
      </button>
    </div>
  );
}
