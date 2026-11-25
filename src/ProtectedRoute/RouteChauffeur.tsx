import { Navigate, Outlet } from "react-router-dom";

export default function RouteChauffeur() {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
        return <Navigate to="/" />;
    }

    if (role !== "chauffeur") {
        return <Navigate to="/" />;
    }

    return <Outlet />;
}