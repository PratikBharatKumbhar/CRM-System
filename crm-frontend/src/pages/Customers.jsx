import { useEffect, useState } from "react";
import {
    getAllCustomers,
    deleteCustomer,
} from "../services/customerService";
import AddCustomerModal from "../components/AddCustomerModal";
import { toast } from "react-toastify";

function Customers() {

    const [customers, setCustomers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

const customersPerPage = 5;
    const [showModal, setShowModal] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [loading, setLoading] = useState(false);
    const [sortConfig, setSortConfig] = useState({
    key: "id",
    direction: "asc",
});
const user = JSON.parse(localStorage.getItem("user"));

   const fetchCustomers = async () => {

    try {

        setLoading(true);

        const response = await getAllCustomers();

        setCustomers(response.data);

    } catch (error) {

        console.error(error);

        toast.error("Failed to fetch customers!");

    } finally {

        setLoading(false);

    }

};

    useEffect(() => {

        fetchCustomers();

    }, []);
    useEffect(() => {
    setCurrentPage(1);
}, [searchTerm]);

    const handleAddCustomer = () => {

        setSelectedCustomer(null);

        setShowModal(true);

    };

    const handleEditCustomer = (customer) => {

        setSelectedCustomer(customer);

        setShowModal(true);

    };

    // NEW DELETE FUNCTION
    const handleDeleteCustomer = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (!confirmDelete) return;

        try {

            await deleteCustomer(id);

           toast.success("Customer Deleted Successfully!");

            fetchCustomers();

        } catch (error) {

            console.error(error);

            toast.error("Failed to delete customer!");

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
    const filteredCustomers = customers.filter((customer) => {

    const search = searchTerm.toLowerCase();

    return (

        customer.firstName.toLowerCase().includes(search) ||

        customer.lastName.toLowerCase().includes(search) ||

        customer.email.toLowerCase().includes(search) ||

        customer.company.toLowerCase().includes(search) ||

        customer.city.toLowerCase().includes(search)   ||

        customer.id.toString().includes(search)

    );

});

const sortedCustomers = [...filteredCustomers].sort((a, b) => {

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

const indexOfLastCustomer = currentPage * customersPerPage;

const indexOfFirstCustomer =
    indexOfLastCustomer - customersPerPage;

const currentCustomers =
    sortedCustomers.slice(
        indexOfFirstCustomer,
        indexOfLastCustomer
    );

const totalPages = Math.ceil(
    sortedCustomers.length / customersPerPage
);

    return (

        <div className="container-fluid p-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

        <h2 className="fw-bold mb-1">
            Customers
        </h2>

        <p className="text-muted mb-0">
            Manage all registered customers.
        </p>

    </div>

    <span className="badge rounded-pill bg-primary fs-6 px-3 py-2">

        Total : {customers.length}

    </span>

</div>

            <div className="row mb-4">

    <div className="col-md-8">

        <input
            type="text"
            className="form-control"
            placeholder="🔍 Search by Name, Email, Company or City..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />

    </div>

    <div className="col-md-4 text-md-end mt-3 mt-md-0">

        {user?.role !== "SALES_EXECUTIVE" && (

            <button
                className="btn btn-primary"
                onClick={handleAddCustomer}
            >

                <i className="bi bi-person-plus-fill me-2"></i>

                Add Customer

            </button>

        )}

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
        onClick={() => handleSort("company")}
    >
        Company {sortConfig.key === "company"
            ? (sortConfig.direction === "asc" ? " ▲" : " ▼")
            : ""}
    </th>

    <th
        style={{ cursor: "pointer" }}
        onClick={() => handleSort("city")}
    >
        City {sortConfig.key === "city"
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
                    Loading Customers...
                </p>

            </td>

        </tr>

    ) : currentCustomers.length === 0 ? (

        <tr>

            <td
    colSpan="7"
    className="text-center py-5"
>

    <i className="bi bi-people display-3 text-secondary"></i>

    <h5 className="mt-3">

        No Customers Found

    </h5>

    <p className="text-muted">

        Try changing your search keyword.

    </p>

</td>

        </tr>

    ) : (

        currentCustomers.map((customer) => (

            <tr key={customer.id}>

                <td>{customer.id}</td>

                <td>
                    {customer.firstName} {customer.lastName}
                </td>

                <td>{customer.email}</td>

                <td>{customer.phone}</td>

                <td>{customer.company}</td>

                <td>{customer.city}</td>

                <td>

                   {user?.role !== "SALES_EXECUTIVE" && (
   <button
    className="btn btn-outline-warning btn-sm me-2"
    onClick={() => handleEditCustomer(customer)}
>
    <i className="bi bi-pencil-square"></i>
</button>
)}

                    {user?.role === "ADMIN" && (
   <button
    className="btn btn-outline-danger btn-sm"
    onClick={() => handleDeleteCustomer(customer.id)}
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

            <AddCustomerModal
                show={showModal}
                handleClose={() => setShowModal(false)}
                refreshCustomers={fetchCustomers}
                customerToEdit={selectedCustomer}
            />

        </div>

    );

}

export default Customers;