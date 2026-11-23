import { Navigate, Outlet } from "react-router-dom";

export default function RouteAdmin() {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
        return <Navigate to="/" />;
    }

    if (role !== "admin") {
        return <Navigate to="/" />;
    }

    return <Outlet />;
}