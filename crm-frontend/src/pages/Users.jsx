import { useEffect, useState } from "react";
import EditUserModal from "../components/EditUserModal";
import AddUserModal from "../components/AddUserModal";

import {
    getAllUsers,
} from "../services/userService";
import { toast } from "react-toastify";

function Users() {

    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [showEditModal, setShowEditModal] = useState(false);
const [showAddModal, setShowAddModal] = useState(false);
const [selectedUser, setSelectedUser] = useState(null);

const usersPerPage = 5;
    // const [showModal, setShowModal] = useState(false);
    // const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [loading, setLoading] = useState(false);
    const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc",
});

   const fetchUsers = async () => {

    try {

        setLoading(true);

        const response = await getAllUsers();

setUsers(response.data);

    } catch (error) {

        console.error(error);

        toast.error("Failed to fetch users!");

    } finally {

        setLoading(false);

    }

};

    useEffect(() => {

        fetchUsers();

    }, []);
    useEffect(() => {
    setCurrentPage(1);
}, [searchTerm]);
    
const handleEditUser = (user) => {

    if (user.role === "ADMIN") {

        toast.warning("Admin account cannot be modified.");

        return;
    }

    setSelectedUser(user);

    setShowEditModal(true);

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
    const filteredUsers = users.filter((user) => {

    const search = searchTerm.toLowerCase();

    return (

    user.firstName.toLowerCase().includes(search) ||

    user.lastName.toLowerCase().includes(search) ||

    user.email.toLowerCase().includes(search) ||

    user.role.toLowerCase().includes(search) ||

    user.id.toString().includes(search)

);

});

const sortedUsers = [...filteredUsers].sort((a, b) => {

    if (sortConfig.key === "id") {

        return sortConfig.direction === "asc"
            ? a.id - b.id
            : b.id - a.id;

    }

    let valueA = a[sortConfig.key]?.toString().toLowerCase() || "";
    let valueB = b[sortConfig.key]?.toString().toLowerCase() || "";

    if (sortConfig.direction === "asc") {
        return valueA.localeCompare(valueB);
    } else {
        return valueB.localeCompare(valueA);
    }

});

const indexOfLastUser = currentPage * usersPerPage;

const indexOfFirstUser =
    indexOfLastUser - usersPerPage;

const currentUsers =
    sortedUsers.slice(
        indexOfFirstUser,
        indexOfLastUser
    );

const totalPages = Math.ceil(
    sortedUsers.length / usersPerPage
);

    return (

        <div className="container-fluid p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

        <h2 className="fw-bold mb-1">
            Users
        </h2>

        <p className="text-muted mb-0">
            Manage all CRM users.
        </p>

    </div>

    <div>

        <span className="badge rounded-pill bg-dark fs-6 px-3 py-2 me-3">

            Total : {users.length}

        </span>

        <button
            className="btn btn-primary"
            onClick={() => setShowAddModal(true)}
        >

            <i className="bi bi-person-plus-fill me-2"></i>

            Add User

        </button>

    </div>

</div>

            <div className="mb-3">

    <input
        type="text"
        className="form-control form-control-lg"
        placeholder="Search by Name, Email or Role..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
    />

</div>

            

            <div className="card shadow-sm border-0 rounded-4">

                <div className="card-body">

                    <table className="table table-hover table-striped align-middle">

                        <thead className="table-dark">

<tr>

    <th
        style={{ cursor: "pointer" }}
        onClick={() => handleSort("id")}
    >
        ID {sortConfig.key === "id"
            ? (sortConfig.direction === "asc" ? " ▲" : " ▼")
            : ""}
    </th>

    <th
        style={{ cursor: "pointer" }}
        onClick={() => handleSort("firstName")}
    >
        Name {sortConfig.key === "firstName"
            ? (sortConfig.direction === "asc" ? " ▲" : " ▼")
            : ""}
    </th>

    <th>Email</th>

    <th>Phone</th>

    <th
        style={{ cursor: "pointer" }}
        onClick={() => handleSort("role")}
    >
        Role {sortConfig.key === "role"
            ? (sortConfig.direction === "asc" ? " ▲" : " ▼")
            : ""}
    </th>

    <th
        style={{ cursor: "pointer" }}
        onClick={() => handleSort("active")}
    >
        Status {sortConfig.key === "active"
            ? (sortConfig.direction === "asc" ? " ▲" : " ▼")
            : ""}
    </th>

    <th>Actions</th>

</tr>

</thead>

                       <tbody>

    {loading ? (

        <tr>

            <td
                colSpan="7"
                className="text-center py-5"
            >

                <div
                    className="spinner-border text-primary"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>

                <p className="mt-3 mb-0">
                    Loading Users...
                </p>

            </td>

        </tr>

    ) : currentUsers.length === 0 ? (

        <tr>

            <td
    colSpan="7"
    className="text-center py-5"
>

    <i className="bi bi-people-fill display-3 text-secondary"></i>

    <h5 className="mt-3">

        No Users Found

    </h5>

    <p className="text-muted">

        Try changing your search keyword.

    </p>

</td>

        </tr>

    ) : (

        currentUsers.map((user) => (

            <tr key={user.id}>

                <td>{user.id}</td>

                <td>
                    {user.firstName} {user.lastName}
                </td>

                <td>{user.email}</td>

                <td>{user.phone}</td>

                <td>
    <span
        className={`badge rounded-pill px-3 py-2 ${
            user.role === "ADMIN"
                ? "bg-danger"
                : user.role === "MANAGER"
                ? "bg-primary"
                : "bg-success"
        }`}
    >
        {user.role}
    </span>
</td>

<td>
    {user.active ? (
        <span className="badge rounded-pill px-3 py-2 bg-success">
            Active
        </span>
    ) : (
        <span className="badge rounded-pill px-3 py-2 bg-danger">
            Inactive
        </span>
    )}
</td>

                <td>

                   <button
    className="btn btn-outline-warning btn-sm"
    onClick={() => handleEditUser(user)}
>
    <i className="bi bi-pencil-square"></i>
</button>

                   

                </td>

            </tr>

        ))

    )}

</tbody>

                    </table>

                </div>

            </div>

            <div className="d-flex justify-content-center mt-4">

    <button
        className="btn btn-outline-primary me-2"
       disabled={loading || currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
    >
        Previous
    </button>

    {!loading &&
    [...Array(totalPages)].map((_, index) => (

        <button
            key={index}
            className={`btn ${
                currentPage === index + 1
                    ? "btn-primary"
                    : "btn-outline-primary"
            } mx-1`}
            onClick={() => setCurrentPage(index + 1)}
        >
            {index + 1}
        </button>

    ))}

    <button
        className="btn btn-outline-primary ms-2"
        disabled={
    loading ||
    currentPage === totalPages ||
    totalPages === 0
}
        onClick={() => setCurrentPage(currentPage + 1)}
    >
        Next
    </button>

</div>

            

            <EditUserModal
    show={showEditModal}
    handleClose={() => setShowEditModal(false)}
    user={selectedUser}
    refreshUsers={fetchUsers}
/>

<AddUserModal
    show={showAddModal}
    handleClose={() => setShowAddModal(false)}
    refreshUsers={fetchUsers}
/>
        </div>
        
        

    );
    

}

export default Users; 