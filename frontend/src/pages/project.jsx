import { useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Apartment Maintenance",
      description: "Maintenance work for rental apartments",
      manager: "John",
      startDate: "2026-12-01",
      endDate: "2026-12-30",
      status: "In Progress",
    },
    {
      id: 2,
      name: "New House Registration",
      description: "Register new rental properties",
      manager: "David",
      startDate: "2026-12-05",
      endDate: "2026-12-20",
      status: "Pending",
    },
    {
      id: 3,
      name: "Property Renovation",
      description: "Renovation of rental house",
      manager: "Smith",
      startDate: "2026-11-01",
      endDate: "2026-11-30",
      status: "Completed",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    manager: "",
    startDate: "",
    endDate: "",
    status: "Pending",
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Reset Form
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      manager: "",
      startDate: "",
      endDate: "",
      status: "Pending",
    });

    setEditId(null);
    setShowForm(false);
  };

  // Add and Update Project
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setProjects(
        projects.map((project) =>
          project.id === editId
            ? { ...formData, id: editId }
            : project
        )
      );

      alert("Project Updated Successfully");
    } else {
      const newProject = {
        ...formData,
        id: Date.now(),
      };

      setProjects([...projects, newProject]);

      alert("Project Added Successfully");
    }

    resetForm();
  };

  // Edit Project
  const handleEdit = (project) => {
    setFormData({
      name: project.name,
      description: project.description,
      manager: project.manager,
      startDate: project.startDate,
      endDate: project.endDate,
      status: project.status,
    });

    setEditId(project.id);
    setShowForm(true);
  };

  // Delete Project
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmDelete) {
      setProjects(
        projects.filter((project) => project.id !== id)
      );

      alert("Project Deleted Successfully");
    }
  };

  // Search and Filter
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.manager.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || project.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Status Style
  const getStatusStyle = (status) => {
    if (status === "Completed") {
      return "bg-green-100 text-green-700";
    }

    if (status === "In Progress") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Project Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your rental house projects
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          + Add Project
        </button>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Projects</p>
          <h2 className="text-3xl font-bold mt-2">
            {projects.length}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Completed</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {projects.filter((p) => p.status === "Completed").length}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">In Progress</p>
          <h2 className="text-3xl font-bold text-blue-600 mt-2">
            {projects.filter((p) => p.status === "In Progress").length}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Pending</p>
          <h2 className="text-3xl font-bold text-yellow-600 mt-2">
            {projects.filter((p) => p.status === "Pending").length}
          </h2>
        </div>

      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-xl font-bold mb-5">
            {editId ? "Edit Project" : "Add New Project"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2 font-medium">
                  Project Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter project name"
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Project Manager
                </label>

                <input
                  type="text"
                  name="manager"
                  value={formData.manager}
                  onChange={handleChange}
                  placeholder="Enter manager name"
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Start Date
                </label>

                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  End Date
                </label>

                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  min={formData.startDate || undefined}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block mb-2 font-medium">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter project description"
                  rows="3"
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

            </div>

            <div className="flex gap-3 mt-6">

              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
              >
                {editId ? "Update Project" : "Save Project"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
              >
                Cancel
              </button>

            </div>

          </form>
        </div>
      )}

      {/* Search and Filter */}
      <div className="bg-white p-5 rounded-xl shadow mb-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search project or manager..."
            className="w-full border p-3 rounded-lg"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full border p-3 rounded-lg"
          >
            <option value="All">All Projects</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

        </div>

      </div>

      {/* Project Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">

        <div className="p-5 border-b">
          <h2 className="text-xl font-bold">
            All Projects
          </h2>
        </div>

        <table className="w-full text-left">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">S.No</th>
              <th className="p-4">Project Name</th>
              <th className="p-4">Manager</th>
              <th className="p-4">Start Date</th>
              <th className="p-4">End Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredProjects.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center p-8">
                  No Projects Found
                </td>
              </tr>
            ) : (
              filteredProjects.map((project, index) => (
                <tr
                  key={project.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    {index + 1}
                  </td>

                  <td className="p-4">
                    <p className="font-semibold">
                      {project.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {project.description}
                    </p>
                  </td>

                  <td className="p-4">
                    {project.manager}
                  </td>

                  <td className="p-4">
                    {project.startDate}
                  </td>

                  <td className="p-4">
                    {project.endDate}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(project.status)}`}
                    >
                      {project.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">

                      <button
                        onClick={() => handleEdit(project)}
                        className="bg-yellow-500 text-white px-3 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(project.id)}
                        className="bg-red-600 text-white px-3 py-2 rounded-lg"
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Projects;