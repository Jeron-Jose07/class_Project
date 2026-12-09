import { Outlet, Link } from "react-router-dom";

function AdminLayout() {
  return (
    <div>
      <nav className="flex gap-5 bg-gray-800 text-white p-4">
        <Link to="admindashboard">Dashboard</Link>
        <Link to="userdetails">User Details</Link>
        <Link to="settings">Settings</Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default AdminLayout;