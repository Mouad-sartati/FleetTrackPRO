import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import { DashboardAdmin } from "./components/dashboard/DashboardAdmin";
import RouteAdmin from "./ProtectedRoute/RouteAdmin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route element={<RouteAdmin/>}>
      <Route path="/dashboard" element={<DashboardAdmin />} />
      </Route>
    </Routes>
  );
}

export default App;