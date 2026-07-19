import { useEffect, useState } from "react";
import { toast } from "react-toastify";
//import { getAllOpportunities } from "../services/opportunityService";
import AddOpportunityModal from "../components/AddOpportunityModal";
import {
    getAllOpportunities,
    deleteOpportunity,
} from "../services/opportunityService";

function Opportunities() {

    const [opportunities, setOpportunities] = useState([]);
    const [loading, setLoading] = useState(false);

    const [showModal, setShowModal] = useState(false);

const [opportunityToEdit, setOpportunityToEdit] = useState(null);

const [searchTerm, setSearchTerm] = useState("");

const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc",
});

const [currentPage, setCurrentPage] = useState(1);
const user = JSON.parse(localStorage.getItem("user"));
const opportunitiesPerPage = 5;

    const fetchOpportunities = async () => {

        try {

            setLoading(true);

            const response = await getAllOpportunities();

            setOpportunities(response.data);

setCurrentPage(1);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };
    const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this opportunity?"
    );

    if (!confirmDelete) return;

    try {

        await deleteOpportunity(id);

        toast.success("Opportunity deleted successfully!");

        fetchOpportunities();

    } catch (error) {

        console.error(error);

        toast.error("Failed to delete opportunity!");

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

useEffect(() => {

    setCurrentPage(1);

}, [searchTerm]);
const getSortIcon = (key) => {

    if (sortConfig.key !== key) {

        return "↕";

    }

    return sortConfig.direction === "asc"
        ? "▲"
        : "▼";

};

const getStageBadge = (stage) => {

    switch (stage) {

        case "Prospecting":
            return "bg-secondary";

        case "Qualified":
            return "bg-info";

        case "Proposal":
            return "bg-primary";

        case "Negotiation":
            return "bg-warning text-dark";

        case "Won":
            return "bg-success";

        case "Lost":
            return "bg-danger";

        default:
            return "bg-secondary";

    }

};
    useEffect(() => {

        fetchOpportunities();

    }, []);

    const filteredOpportunities = opportunities.filter((opportunity) => {

    const search = searchTerm.toLowerCase();

    return (

        String(opportunity.id).includes(searchTerm) ||

        opportunity.opportunityName
            .toLowerCase()
            .includes(search) ||

        opportunity.customerName
            .toLowerCase()
            .includes(search) ||

        opportunity.email
            .toLowerCase()
            .includes(search) ||

        opportunity.company
            .toLowerCase()
            .includes(search)

    );

});

const sortedOpportunities = [...filteredOpportunities].sort((a, b) => {

    let aValue = a[sortConfig.key];
    let bValue = b[sortConfig.key];

    if (typeof aValue === "string") {

        return sortConfig.direction === "asc"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);

    }

    return sortConfig.direction === "asc"
        ? aValue - bValue
        : bValue - aValue;

});

const indexOfLastOpportunity =
    currentPage * opportunitiesPerPage;

const indexOfFirstOpportunity =
    indexOfLastOpportunity - opportunitiesPerPage;

const currentOpportunities =
    sortedOpportunities.slice(
        indexOfFirstOpportunity,
        indexOfLastOpportunity
    );

const totalPages = Math.ceil(
    sortedOpportunities.length / opportunitiesPerPage
);

    return (

        <div className="container-fluid p-4">

           <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

        <h2 className="fw-bold mb-1">
            Opportunities
        </h2>

        <p className="text-muted mb-0">
            Manage all sales opportunities.
        </p>

    </div>

    <span className="badge rounded-pill bg-warning text-dark fs-6 px-3 py-2">

        Total : {opportunities.length}

    </span>

</div>

           <div className="row mb-4">

    <div className="col-md-8">

        <input
            type="text"
            className="form-control form-control-lg"
            placeholder="🔍 Search by Opportunity, Customer, Email or Company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />

    </div>

    <div className="col-md-4 text-md-end mt-3 mt-md-0">

        {user?.role !== "SALES_EXECUTIVE" && (

            <button
                className="btn btn-primary"
                onClick={() => {

                    setOpportunityToEdit(null);

                    setShowModal(true);

                }}
            >
                <i className="bi bi-briefcase-fill me-2"></i>

                Add Opportunity
            </button>

        )}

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
        Loading Opportunities...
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
    onClick={() => handleSort("opportunityName")}
>
    Opportunity {getSortIcon("opportunityName")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("customerName")}
>
    Customer {getSortIcon("customerName")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("email")}
>
    Email {getSortIcon("email")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("company")}
>
    Company {getSortIcon("company")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("amount")}
>
    Amount {getSortIcon("amount")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("stage")}
>
    Stage {getSortIcon("stage")}
</th>

<th
    style={{ cursor: "pointer" }}
    onClick={() => handleSort("expectedCloseDate")}
>
    Expected Close {getSortIcon("expectedCloseDate")}
</th>

<th>Actions</th>
                </tr>

            </thead>

            <tbody>

                {currentOpportunities.map((opportunity) => (

                    <tr key={opportunity.id}>

                        <td>{opportunity.id}</td>

                        <td>{opportunity.opportunityName}</td>

                        <td>{opportunity.customerName}</td>

                        <td>{opportunity.email}</td>

                        <td>{opportunity.company}</td>

                        <td>₹ {opportunity.amount}</td>

                        <td>

    <span
        className={`badge rounded-pill ${getStageBadge(opportunity.stage)}`}
    >
        {opportunity.stage}
    </span>

</td>

                        <td>
                            {new Date(opportunity.expectedCloseDate)
                                .toLocaleDateString()}
                        </td>

                        <td>

                           {user?.role !== "SALES_EXECUTIVE" && (
    <button
    className="btn btn-outline-warning btn-sm me-2"
    onClick={() => {

        setOpportunityToEdit(opportunity);

        setShowModal(true);

    }}
>
    <i className="bi bi-pencil-square"></i>
</button>
)}
                           {user?.role === "ADMIN" && (
   <button
    className="btn btn-outline-danger btn-sm"
    onClick={() => handleDelete(opportunity.id)}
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

           <AddOpportunityModal
    show={showModal}
    handleClose={() => setShowModal(false)}
    refreshOpportunities={fetchOpportunities}
    opportunityToEdit={opportunityToEdit}
/>

        </div>

    );

}

export default Opportunities;