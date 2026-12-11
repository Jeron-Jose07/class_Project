import { useState } from "react";

function Team() {
    const [members, setMembers] = useState([
        {
            id: 1,
            name: "Arun Kumar",
            email: "arun@gmail.com",
            role: "Manager",
            department: "Management"
        },
        {
            id: 2,
            name: "Rahul",
            email: "rahul@gmail.com",
            role: "Property Manager",
            department: "Property"
        },
        {
            id: 3,
            name: "Priya",
            email: "priya@gmail.com",
            role: "Support Staff",
            department: "Customer Support"
        }
    ]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "Staff",
        department: "Management"
    });

    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!formData.name.trim() || !formData.email.trim()) {
            alert("Please fill all required fields");
            return;
        }

        if (editId) {
            setMembers(
                members.map((member) =>
                    member.id === editId
                        ? { ...member, ...formData }
                        : member
                )
            );
        } else {
            const newMember = {
                id: Date.now(),
                ...formData
            };

            setMembers([...members, newMember]);
        }

        resetForm();
    }

    function handleEdit(member) {
        setEditId(member.id);

        setFormData({
            name: member.name,
            email: member.email,
            role: member.role,
            department: member.department
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    function handleDelete(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this member?"
        );

        if (confirmDelete) {
            setMembers(
                members.filter((member) => member.id !== id)
            );
        }
    }

    function resetForm() {
        setFormData({
            name: "",
            email: "",
            role: "Staff",
            department: "Management"
        });

        setEditId(null);
    }

    const filteredMembers = members.filter((member) =>
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase()) ||
        member.role.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Team Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage your rental house management team
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="text-gray-500">Total Members</p>
                        <h2 className="text-3xl font-bold text-blue-600">
                            {members.length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="text-gray-500">Managers</p>
                        <h2 className="text-3xl font-bold text-green-600">
                            {members.filter(
                                (m) => m.role.toLowerCase().includes("manager")
                            ).length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="text-gray-500">Other Staff</p>
                        <h2 className="text-3xl font-bold text-purple-600">
                            {members.filter(
                                (m) => !m.role.toLowerCase().includes("manager")
                            ).length}
                        </h2>
                    </div>

                </div>

                {/* Add Member Form */}
                <div className="bg-white p-6 rounded-xl shadow mb-8">

                    <h2 className="text-xl font-bold text-gray-800 mb-5">
                        {editId ? "Edit Team Member" : "Add Team Member"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block mb-2 font-medium">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter member name"
                                    className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email"
                                    className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Role
                                </label>

                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-lg"
                                >
                                    <option value="Staff">Staff</option>
                                    <option value="Manager">Manager</option>
                                    <option value="Property Manager">
                                        Property Manager
                                    </option>
                                    <option value="Support Staff">
                                        Support Staff
                                    </option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Department
                                </label>

                                <select
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-lg"
                                >
                                    <option value="Management">
                                        Management
                                    </option>
                                    <option value="Property">
                                        Property
                                    </option>
                                    <option value="Customer Support">
                                        Customer Support
                                    </option>
                                    <option value="Maintenance">
                                        Maintenance
                                    </option>
                                </select>
                            </div>

                        </div>

                        <div className="flex gap-3 mt-6">

                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                            >
                                {editId ? "Update Member" : "Add Member"}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600"
                                >
                                    Cancel
                                </button>
                            )}

                        </div>

                    </form>
                </div>

                {/* Search */}
                <div className="bg-white p-5 rounded-xl shadow mb-6">

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, email or role..."
                        className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                </div>

                {/* Team Members */}
                <div className="bg-white p-6 rounded-xl shadow">

                    <h2 className="text-xl font-bold mb-5">
                        Team Members ({filteredMembers.length})
                    </h2>

                    {filteredMembers.length === 0 ? (
                        <p className="text-center text-gray-500 py-8">
                            No team members found
                        </p>
                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                            {filteredMembers.map((member) => (

                                <div
                                    key={member.id}
                                    className="border rounded-xl p-5 hover:shadow-lg transition"
                                >

                                    <div className="flex items-center gap-4 mb-4">

                                        <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">
                                            {member.name.charAt(0).toUpperCase()}
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-lg text-gray-800">
                                                {member.name}
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                {member.role}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="space-y-2 text-sm text-gray-600">

                                        <p>
                                            <strong>Email:</strong> {member.email}
                                        </p>

                                        <p>
                                            <strong>Department:</strong> {member.department}
                                        </p>

                                    </div>

                                    <div className="flex gap-3 mt-5">

                                        <button
                                            onClick={() => handleEdit(member)}
                                            className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(member.id)}
                                            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default Team;
