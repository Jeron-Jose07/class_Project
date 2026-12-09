
import { BrowserRouter, Routes, Route } from "react-router-dom";

// User Pages
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/project";
import Tasks from "./pages/tasks";
import Team from "./pages/Team";
import Settings from "./pages/Settings";
import Clients from "./pages/Clients";
import Calender from "./pages/Calender";

// Admin Pages
import AdminLayout from "./pages/Admin/adminlayout";
import AdminDashboard from "./pages/Admin/dashboard";
import AdminSettings from "./pages/Admin/settings";
import UserDetails from "./pages/Admin/userDetails";

import "./App.css";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* User Routes */}

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/project" element={<Projects />} />

        <Route path="/tasks" element={<Tasks />} />

        <Route path="/team" element={<Team />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="/clients" element={<Clients />} />

        <Route path="/calender" element={<Calender />} />



        {/* Admin Layout and Nested Routes */}

        <Route path="/adminlayout" element={<AdminLayout />}>

          <Route
            path="admindashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="userdetails"
            element={<UserDetails />}
          />

          <Route
            path="settings"
            element={<AdminSettings />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;
