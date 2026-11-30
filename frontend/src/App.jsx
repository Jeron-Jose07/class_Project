import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/login';
import Projects from './pages/project';
import Tasks from './pages/tasks';
import Team from './pages/team';
import Settings from './pages/settings';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Calender from './pages/Calender';
import Register from './pages/register';

import './App.css';

import Admin from './pages/Admin/adminlayout';
import UserDetails from './pages/Admin/userDetails';
import AdminDashboard from './pages/Admin/dashboard';
import AdminSettings from './pages/Admin/settings';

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

        <Route path="/adminlayout" element={<Admin />}>

          <Route
            path="admindashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="adminsettings"
            element={<AdminSettings />}
          />

          <Route
            path="userdetails"
            element={<UserDetails />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
