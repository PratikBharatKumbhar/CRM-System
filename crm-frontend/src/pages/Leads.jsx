import { useEffect, useState } from "react";
// import MainLayout from "../layouts/MainLayout";
// import { getAllLeads } from "../services/leadService";
import AddLeadModal from "../components/AddLeadModal";
import { toast } from "react-toastify";
import {
    getAllLeads,
    deleteLead,
} from "../services/leadService";
function Leads() {
    const [leads, setLeads] = useState([]);
const [loading, setLoading] = useState(false);
const [showModal, setShowModal] = useState(false);

const [leadToEdit, setLeadToEdit] = useState(null);
const [searchTerm, setSearchTerm] = useState("");

const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc",
});
const [currentPage, setCurrentPage] = useState(1);
const user = JSON.parse(localStorage.getItem("user"));
const leadsPerPage = 5;
useEffect(() => {

    setCurrentPage(1);

}, [searchTerm]);

const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this lead?"
    );

    if (!confirmDelete) return;

    try {

        await deleteLead(id);

        toast.success("Lead deleted successfully!");

        fetchLeads();

    } catch (error) {

        console.error(error);

        toast.error("Failed to delete lead!");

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
const fetchLeads = async () => {

    try {

        setLoading(true);

        const response = await getAllLeads();

        setLeads(response.data);

        setCurrentPage(1);

    } catch (error) {

        console.error(error);

    } finally {

        setLoading(false);

    }

};
useEffect(() => {

    fetchLeads();

}, []);

const filteredLeads = leads.filter((lead) => {

    const search = searchTerm.toLowerCase();

    return (

        String(lead.id).includes(searchTerm) ||

        `${lead.firstName} ${lead.lastName}`
            .toLowerCase()
            .includes(search) ||

        lead.email
            .toLowerCase()
            .includes(search) ||

        String(lead.phone).includes(searchTerm) ||

        lead.company
            .toLowerCase()
            .includes(search)

    );

});
// console.log(leads);
const sortedLeads = [...filteredLeads].sort((a, b) => {

    let aValue = a[sortConfig.key];
    let bValue = b[sortConfig.key];

    // Full Name Sorting
    if (sortConfig.key === "name") {

        aValue = `${a.firstName} ${a.lastName}`;
        bValue = `${b.firstName} ${b.lastName}`;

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
const indexOfLastLead = currentPage * leadsPerPage;

const indexOfFirstLead =
    indexOfLastLead - leadsPerPage;

const currentLeads =
    sortedLeads.slice(
        indexOfFirstLead,
        indexOfLastLead
    );

const totalPages = Math.ceil(
    sortedLeads.length / leadsPerPage
);
 return (
    <>
        <div className="container-fluid p-4">

    <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

        <h2 className="fw-bold mb-1">
            Leads
        </h2>

        <p className="text-muted mb-0">
            Manage all sales leads.
        </p>

    </div>

    <span className="badge rounded-pill bg-success fs-6 px-3 py-2">

        Total : {leads.length}

    </span>

</div>

    <div className="row mb-4">

    <div className="col-md-8">

        <input
            type="text"
            className="form-control form-control-lg"
            placeholder="🔍 Search by Name, Email, Company or Phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />

    </div>

    <div className="col-md-4 text-md-end mt-3 mt-md-0">

        <button
            className="btn btn-primary"
            onClick={() => {
                setLeadToEdit(null);
                setShowModal(true);
            }}
        >

            <i className="bi bi-person-plus-fill me-2"></i>

            Add Lead

        </button>

    </div>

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
    ID {getSortIcon("id")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("name")}
>
    Name {getSortIcon("name")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("email")}
>
    Email {getSortIcon("email")}
</th>

<th>
    Phone
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("company")}
>
    Company {getSortIcon("company")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("status")}
>
    Status {getSortIcon("status")}
</th>

<th>
    Actions
</th>

                    </tr>

                </thead>

                <tbody>

                    {loading ? (

                        <tr>

                            <td
                                colSpan="7"
                                className="text-center"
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
    Loading Leads...
</p>

                            </td>

                        </tr>

                    ) : filteredLeads.length === 0 ? (

                        <tr>

                            <td
    colSpan="7"
    className="text-center py-5"
>

    <i className="bi bi-person-lines-fill display-3 text-secondary"></i>

    <h5 className="mt-3">
        No Leads Found
    </h5>

    <p className="text-muted">
        Try changing your search keyword.
    </p>

</td>

                        </tr>

                    ) : (

                        currentLeads.map((lead) => (

                            <tr key={lead.id}>

                                <td>{lead.id}</td>

                                <td>
                                    {lead.firstName} {lead.lastName}
                                </td>

                                <td>{lead.email}</td>

                                <td>{lead.phone}</td>

                                <td>{lead.company}</td>

                                <td>

                                    <span
    className={`badge rounded-pill ${
        lead.status === "NEW"
            ? "bg-primary"
            : lead.status === "QUALIFIED"
            ? "bg-success"
            : lead.status === "CONTACTED"
            ? "bg-warning text-dark"
            : "bg-danger"
    }`}
>
    {lead.status}
</span>

                                </td>

                                <td>

                                    <button
    className="btn btn-outline-warning btn-sm me-2"
    onClick={() => {
        setLeadToEdit(lead);
        setShowModal(true);
    }}
>
    <i className="bi bi-pencil-square"></i>
</button>

                                    {user?.role === "ADMIN" && (
    <button
    className="btn btn-outline-danger btn-sm"
    onClick={() => handleDelete(lead.id)}
>
    <i className="bi bi-trash"></i>
</button>
)}

                                </td>

                            </tr>

                        ))

                    )}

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
    <AddLeadModal
    show={showModal}
    handleClose={() => setShowModal(false)}
    refreshLeads={fetchLeads}
    leadToEdit={leadToEdit}
/>

</div>
    </>
);
}

export default Leads;