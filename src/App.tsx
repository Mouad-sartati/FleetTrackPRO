
import { Routes, Route } from "react-router-dom";

import Login from "./components/Login";

import CreateUser from "./components/dashboard/CreateUser";
import EditUser from "./components/dashboard/EditUser";
import CreateCamion from "./components/dashboard/CreateCamion";
import EditCamion from "./components/dashboard/EditCamion";

import DashboardChauffeur from "./components/DashboardChauffeur/Dashboard.Chauffeur";

import RouteAdmin from "./ProtectedRoute/RouteAdmin";
import RouteChauffeur from "./ProtectedRoute/RouteChauffeur";

import AdminLayout from "./layouts/AdminLayout";
import DriverLayout from "./layouts/DriverLayout";

import DashboardAdmin from "./components/dashboard/DashboardAdmin";

import UsersPage from "./pages/admin/UsersPage";
import CamionsPage from "./pages/admin/CamionsPage";

import MyTripsPage from "./pages/chauffeur/MyTripsPage";
import RemorqueList from "./components/dashboard/RemorqueList";
import CreateRemorque from "./components/dashboard/CreateRemorque";
import EditRemorque from "./components/dashboard/EditRemorque";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<RouteAdmin />}>
        <Route element={<AdminLayout />}>
          <Route
            path="/dashboard/admin"
            element={<DashboardAdmin />}
          />
   
          <Route
            path="/dashboard/users"
            element={<UsersPage />}
          />

          <Route
            path="/dashboard/users/create"
            element={<CreateUser />}
          />

          <Route
            path="/dashboard/users/edit/:id"
            element={<EditUser />}
          />

          <Route
            path="/dashboard/camions"
            element={<CamionsPage />}
          />

          <Route
            path="/dashboard/camion/create"
            element={<CreateCamion />}
          />

          <Route
            path="/dashboard/camion/edit/:id"
            element={<EditCamion />}
          />
          <Route path="/dashboard/remorques" element={<RemorqueList/>}/>
          <Route path="/dashboard/remorques" element={<RemorqueList />} />
<Route path="/dashboard/remorques/create" element={<CreateRemorque />} />
<Route path="/dashboard/remorques/edit/:id" element={<EditRemorque />} />
        </Route>
      </Route>

      <Route element={<RouteChauffeur />}>
        <Route element={<DriverLayout />}>
          <Route
            path="/dashboard/chauffeur"
            element={<DashboardChauffeur />}
          />

          <Route
            path="/dashboard/chauffeur/trajets"
            element={<MyTripsPage />}
          />
        </Route>
      </Route>gjk

      <Route
        path="*"
        element={<h1>404 - Page Not Found</h1>}
      />
    </Routes>
  );
}

export default App;
