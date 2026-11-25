
import { Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import { DashboardAdmin } from "./components/dashboard/DashboardAdmin";
import RouteAdmin from "./ProtectedRoute/RouteAdmin";

import CreateUser from "./components/dashboard/CreateUser";
import EditUser from "./components/dashboard/EditUser";
import CreateCamion from "./components/dashboard/CreateCamion";
import EditCamion from "./components/dashboard/EditCamion";

import DashboardChauffeur from "./components/DashboardChauffeur/Dashboard.Chauffeur";
import RouteChauffeur from "./ProtectedRoute/RouteChauffeur";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<RouteAdmin />}>
        <Route path="/dashboard/admin" element={<DashboardAdmin />} />
        <Route path="/dashboard/users/create" element={<CreateUser />} />
        <Route path="/dashboard/users/edit/:id" element={<EditUser />} />
        <Route path="/dashboard/camion/create" element={<CreateCamion />} />
        <Route path="/dashboard/camion/edit/:id" element={<EditCamion />} />
      </Route>

      <Route element={<RouteChauffeur />}>
        <Route
          path="/dashboard/chauffeur"
          element={<DashboardChauffeur />}
        />
      </Route>
    </Routes>
  );
}

export default App;
