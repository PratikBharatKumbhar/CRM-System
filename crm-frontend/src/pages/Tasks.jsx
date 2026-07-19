import { useEffect, useState } from "react";
import {
    getAllTasks,
    addTask,
    updateTask,
    deleteTask,
} from "../services/taskService";
import AddTaskModal from "../components/AddTaskModal";
import { toast } from "react-toastify";

function Tasks() {

    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(false);

    const [showModal, setShowModal] = useState(false);

const [taskToEdit, setTaskToEdit] = useState(null);

const [searchTerm, setSearchTerm] = useState("");

const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc",
});

const [currentPage, setCurrentPage] = useState(1);
const user = JSON.parse(localStorage.getItem("user"));
const tasksPerPage = 5;

useEffect(() => {

    setCurrentPage(1);

}, [searchTerm]);

    const fetchTasks = async () => {

        try {

            setLoading(true);

            const response = await getAllTasks();

            setTasks(response.data);
            setCurrentPage(1);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchTasks();

    }, []);

    const filteredTasks = tasks.filter((task) => {

    const search = searchTerm.toLowerCase();

    return (

        String(task.id).includes(searchTerm) ||

        task.title
            .toLowerCase()
            .includes(search) ||

        task.assignedTo
            .toLowerCase()
            .includes(search) ||

        task.status
            .toLowerCase()
            .includes(search) ||

        task.priority
            .toLowerCase()
            .includes(search)

    );

});

const sortedTasks = [...filteredTasks].sort((a, b) => {

    let aValue = a[sortConfig.key];
    let bValue = b[sortConfig.key];

    if (sortConfig.key === "dueDate") {

        aValue = new Date(aValue);
        bValue = new Date(bValue);

        return sortConfig.direction === "asc"
            ? aValue - bValue
            : bValue - aValue;

    }

    if (typeof aValue === "string") {

        return sortConfig.direction === "asc"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);

    }

    return sortConfig.direction === "asc"
        ? aValue - bValue
        : bValue - aValue;

});

const indexOfLastTask =
    currentPage * tasksPerPage;

const indexOfFirstTask =
    indexOfLastTask - tasksPerPage;

const currentTasks =
    sortedTasks.slice(
        indexOfFirstTask,
        indexOfLastTask
    );

const totalPages = Math.ceil(
    sortedTasks.length / tasksPerPage
);

    const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {

        await deleteTask(id);

        toast.success("Task deleted successfully!");

        fetchTasks();

    } catch (error) {

        console.error(error);

        toast.error("Failed to delete task!");

    }

};

const handleSort = (key) => {

    let direction = "asc";

    if (
        sortConfig.key === key &&
        sortConfig.direction === "asc"
    ) {
        direction = "desc";
    }

    setSortConfig({
        key,
        direction,
    });

};

const getSortIcon = (key) => {

    if (sortConfig.key !== key) {

        return "↕";

    }

    return sortConfig.direction === "asc"
        ? "▲"
        : "▼";

};
const getStatusBadge = (status) => {

    switch (status) {

        case "PENDING":
            return "bg-warning text-dark";

        case "IN_PROGRESS":
            return "bg-primary";

        case "COMPLETED":
            return "bg-success";

        default:
            return "bg-secondary";

    }

};

const getPriorityBadge = (priority) => {

    switch (priority) {

        case "HIGH":
            return "bg-danger";

        case "MEDIUM":
            return "bg-warning text-dark";

        case "LOW":
            return "bg-success";

        default:
            return "bg-secondary";

    }

};

    return (

        <div className="container-fluid p-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

        <h2 className="fw-bold mb-1">
            Tasks
        </h2>

        <p className="text-muted mb-0">
            Manage all assigned tasks.
        </p>

    </div>

    <span className="badge rounded-pill bg-danger fs-6 px-3 py-2">

        Total : {tasks.length}

    </span>

</div>

          <div className="row mb-4">

    <div className="col-md-8">

        <input
            type="text"
            className="form-control form-control-lg"
            placeholder="🔍 Search by Title, Assigned To, Status or Priority..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />

    </div>

    <div className="col-md-4 text-md-end mt-3 mt-md-0">

        <button
            className="btn btn-primary"
            onClick={() => {

                setTaskToEdit(null);

                setShowModal(true);

            }}
        >

            <i className="bi bi-plus-square-fill me-2"></i>

            Add Task

        </button>

    </div>

</div>

            {loading ? (

                <div className="text-center py-5">

    <div
        className="spinner-border text-primary"
        role="status"
    >
        <span className="visually-hidden">
            Loading...
        </span>
    </div>

    <p className="mt-3 mb-0">
        Loading Tasks...
    </p>

</div>

            ) : (

               <div className="card shadow-sm border-0 rounded-4">

    <div className="card-body">

        <table className="table table-hover table-striped align-middle">

            <thead className="table-dark">

                <tr>

                   <th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("id")}
>
    ID {getSortIcon("id")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("title")}
>
    Title {getSortIcon("title")}
</th>

<th>Description</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("assignedTo")}
>
    Assigned To {getSortIcon("assignedTo")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("dueDate")}
>
    Due Date {getSortIcon("dueDate")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("status")}
>
    Status {getSortIcon("status")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("priority")}
>
    Priority {getSortIcon("priority")}
</th>

<th>Actions</th>

                </tr>

            </thead>

            <tbody>

                {currentTasks.map((task) => (

                    <tr key={task.id}>

                        <td>{task.id}</td>

                        <td>{task.title}</td>

                        <td>{task.description}</td>

                        <td>{task.assignedTo}</td>

                        <td>
                            {new Date(task.dueDate)
                                .toLocaleDateString("en-GB")}
                        </td>

                        <td>

   <span
    className={`badge rounded-pill px-3 py-2 ${getStatusBadge(task.status)}`}
>
    {task.status}
</span>

</td>

                        <td>

    <span
    className={`badge rounded-pill px-3 py-2 ${getPriorityBadge(task.priority)}`}
>
    {task.priority}
</span>

</td>

                        <td>

                          <button
    className="btn btn-outline-warning btn-sm me-2"
    onClick={() => {

        setTaskToEdit(task);

        setShowModal(true);

    }}
>
    <i className="bi bi-pencil-square"></i>
</button>

                           {user?.role === "ADMIN" && (
    <button
    className="btn btn-outline-danger btn-sm"
    onClick={() => handleDelete(task.id)}
>
    <i className="bi bi-trash"></i>
</button>
)}

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

        {totalPages > 0 && (

<div className="d-flex justify-content-between align-items-center mt-3">

    <button
        className="btn btn-outline-primary"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
    >
        Previous
    </button>

    <div>

        {[...Array(totalPages)].map((_, index) => (

            <button
                key={index}
                className={`btn mx-1 ${
                    currentPage === index + 1
                        ? "btn-primary"
                        : "btn-outline-primary"
                }`}
                onClick={() => setCurrentPage(index + 1)}
            >
                {index + 1}
            </button>

        ))}

    </div>

    <button
        className="btn btn-outline-primary"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
    >
        Next
    </button>

</div>

)}

    </div>

</div>

            )}

           <AddTaskModal
    show={showModal}
    handleClose={() => setShowModal(false)}
    refreshTasks={fetchTasks}
    taskToEdit={taskToEdit}
/>

        </div>

    );

}

export default Tasks;