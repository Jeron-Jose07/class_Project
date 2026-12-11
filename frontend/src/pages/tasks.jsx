import { useEffect, useState } from "react";
import API from "../components/api";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState("");

    const [taskData, setTaskData] = useState({
        title: "",
        description: "",
        priority: "Medium",
        category: "General",
        dueDate: "",
        status: "Pending"
    });

    // Get JWT token
    const getHeaders = () => {
        const token = localStorage.getItem("token");

        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
    };

    // Get all tasks
    const getTasks = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                "/api/tasks/all",
                getHeaders()
            );

            setTasks(response.data.data || []);

        } catch (error) {
            console.log(error);
            setMessage(
                error.response?.data?.message || "Unable to fetch tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    // Handle input changes
    function handleChange(e) {
        const { name, value } = e.target;

        setTaskData({
            ...taskData,
            [name]: value
        });
    }

    // Add or Update Task
    async function handleSubmit(e) {
        e.preventDefault();

        if (!taskData.title.trim()) {
            alert("Please enter task title");
            return;
        }

        try {
            if (editId) {
                await API.put(
                    `/api/tasks/update/${editId}`,
                    taskData,
                    getHeaders()
                );

                setMessage("Task updated successfully");
            } else {
                await API.post(
                    "/api/tasks/add",
                    taskData,
                    getHeaders()
                );

                setMessage("Task added successfully");
            }

            resetForm();
            getTasks();

        } catch (error) {
            console.log(error);
            setMessage(
                error.response?.data?.message || "Something went wrong"
            );
        }
    }

    // Reset form
    function resetForm() {
        setTaskData({
            title: "",
            description: "",
            priority: "Medium",
            category: "General",
            dueDate: "",
            status: "Pending"
        });

        setEditId(null);
    }

    // Edit Task
    function handleEdit(task) {
        setEditId(task._id);

        setTaskData({
            title: task.title || "",
            description: task.description || "",
            priority: task.priority || "Medium",
            category: task.category || "General",
            dueDate: task.dueDate
                ? task.dueDate.substring(0, 10)
                : "",
            status: task.status || "Pending"
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Delete Task
    async function handleDelete(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(
                `/api/tasks/delete/${id}`,
                getHeaders()
            );

            setMessage("Task deleted successfully");
            getTasks();

        } catch (error) {
            console.log(error);
            setMessage(
                error.response?.data?.message || "Delete failed"
            );
        }
    }

    // Update Task Status
    async function handleStatusChange(id, status) {
        try {
            await API.put(
                `/api/tasks/update/${id}`,
                { status },
                getHeaders()
            );

            getTasks();

        } catch (error) {
            console.log(error);
            setMessage("Unable to update task status");
        }
    }

    // Search and filter tasks
    const filteredTasks = tasks.filter((task) => {
        const searchMatch =
            task.title.toLowerCase().includes(search.toLowerCase()) ||
            (task.description || "")
                .toLowerCase()
                .includes(search.toLowerCase());

        const statusMatch =
            statusFilter === "" || task.status === statusFilter;

        const priorityMatch =
            priorityFilter === "" || task.priority === priorityFilter;

        return searchMatch && statusMatch && priorityMatch;
    });

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Task Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage your daily tasks and activities
                    </p>
                </div>

                {/* Message */}
                {message && (
                    <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5 flex justify-between">
                        <span>{message}</span>

                        <button onClick={() => setMessage("")}>
                            ✕
                        </button>
                    </div>
                )}

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                    <div className="bg-white p-5 rounded-xl shadow">
                        <p className="text-gray-500">Total Tasks</p>
                        <h2 className="text-3xl font-bold text-blue-600">
                            {tasks.length}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow">
                        <p className="text-gray-500">Pending</p>
                        <h2 className="text-3xl font-bold text-yellow-500">
                            {pendingTasks}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow">
                        <p className="text-gray-500">In Progress</p>
                        <h2 className="text-3xl font-bold text-purple-600">
                            {inProgressTasks}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow">
                        <p className="text-gray-500">Completed</p>
                        <h2 className="text-3xl font-bold text-green-600">
                            {completedTasks}
                        </h2>
                    </div>

                </div>

                {/* Task Form */}
                <div className="bg-white p-6 rounded-xl shadow mb-8">

                    <h2 className="text-xl font-bold mb-5 text-gray-800">
                        {editId ? "Edit Task" : "Add New Task"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block mb-2 font-medium">
                                    Task Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={taskData.title}
                                    onChange={handleChange}
                                    placeholder="Enter task title"
                                    className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Category
                                </label>

                                <input
                                    type="text"
                                    name="category"
                                    value={taskData.category}
                                    onChange={handleChange}
                                    placeholder="Enter category"
                                    className="w-full border p-3 rounded-lg outline-none"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Priority
                                </label>

                                <select
                                    name="priority"
                                    value={taskData.priority}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-lg"
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Due Date
                                </label>

                                <input
                                    type="date"
                                    name="dueDate"
                                    value={taskData.dueDate}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-lg"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={taskData.status}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-lg"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={taskData.description}
                                    onChange={handleChange}
                                    placeholder="Enter task description"
                                    className="w-full border p-3 rounded-lg"
                                    rows="2"
                                />
                            </div>

                        </div>

                        <div className="flex gap-3 mt-6">

                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                            >
                                {editId ? "Update Task" : "Add Task"}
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

                {/* Search and Filters */}
                <div className="bg-white p-5 rounded-xl shadow mb-6">

                    <h2 className="text-xl font-bold mb-4">
                        Search and Filter
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border p-3 rounded-lg"
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="border p-3 rounded-lg"
                        >
                            <option value="">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>

                        <select
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                            className="border p-3 rounded-lg"
                        >
                            <option value="">All Priority</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>

                    </div>
                </div>

                {/* Task List */}
                <div className="bg-white p-6 rounded-xl shadow">

                    <h2 className="text-xl font-bold mb-5">
                        My Tasks ({filteredTasks.length})
                    </h2>

                    {loading ? (
                        <p className="text-center text-gray-500">
                            Loading tasks...
                        </p>
                    ) : filteredTasks.length === 0 ? (
                        <p className="text-center text-gray-500 py-8">
                            No tasks found
                        </p>
                    ) : (

                        <div className="space-y-4">

                            {filteredTasks.map((task) => (

                                <div
                                    key={task._id}
                                    className="border rounded-xl p-5 hover:shadow-md transition"
                                >

                                    <div className="flex flex-col md:flex-row md:justify-between gap-4">

                                        <div className="flex-1">

                                            <h3 className={`text-lg font-bold ${
                                                task.status === "Completed"
                                                    ? "line-through text-gray-400"
                                                    : "text-gray-800"
                                            }`}>
                                                {task.title}
                                            </h3>

                                            <p className="text-gray-500 mt-2">
                                                {task.description}
                                            </p>

                                            <div className="flex flex-wrap gap-2 mt-4">

                                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                                                    {task.category}
                                                </span>

                                                <span className={`px-3 py-1 rounded-full text-sm ${
                                                    task.priority === "High"
                                                        ? "bg-red-100 text-red-700"
                                                        : task.priority === "Medium"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-green-100 text-green-700"
                                                }`}>
                                                    {task.priority}
                                                </span>

                                                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                                                    {task.status}
                                                </span>

                                            </div>

                                            <p className="text-sm text-gray-500 mt-3">
                                                Due Date: {
                                                    task.dueDate
                                                        ? new Date(task.dueDate).toLocaleDateString()
                                                        : "Not set"
                                                }
                                            </p>

                                        </div>

                                        <div className="flex flex-wrap md:flex-col gap-2">

                                            <select
                                                value={task.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        task._id,
                                                        e.target.value
                                                    )
                                                }
                                                className="border p-2 rounded-lg text-sm"
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="In Progress">In Progress</option>
                                                <option value="Completed">Completed</option>
                                            </select>

                                            <button
                                                onClick={() => handleEdit(task)}
                                                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(task._id)}
                                                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                                            >
                                                Delete
                                            </button>

                                        </div>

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

export default Tasks;
