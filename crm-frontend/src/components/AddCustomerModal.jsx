import { useState, useEffect } from "react";
import {
    addCustomer,
    updateCustomer,
} from "../services/customerService";
import { toast } from "react-toastify";


const emptyCustomer = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    city: "",
};

function AddCustomerModal({
    show,
    handleClose,
    refreshCustomers,
    customerToEdit,
}) {

    const [customer, setCustomer] = useState(emptyCustomer);
    const [errors, setErrors] = useState({});

    useEffect(() => {

        if (customerToEdit) {

            setCustomer(customerToEdit);

        } else {

            setCustomer(emptyCustomer);

        }

    }, [customerToEdit, show]);

    const handleChange = (e) => {

    const { name, value } = e.target;

    setCustomer({
        ...customer,
        [name]: value,
    });

    setErrors({
        ...errors,
        [name]: "",
    });
};

    const validateForm = () => {

    let newErrors = {};

    if (customer.firstName.trim().length < 2) {
        newErrors.firstName = "First Name must be at least 2 characters.";
    }

    if (customer.lastName.trim().length < 2) {
        newErrors.lastName = "Last Name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(customer.email)) {
        newErrors.email = "Please enter a valid email address.";
    }

    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(customer.phone)) {
        newErrors.phone = "Phone number must contain exactly 10 digits.";
    }

    if (customer.company.trim() === "") {
        newErrors.company = "Company name is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
};

    const handleSubmit = async (e) => {

        e.preventDefault();
        if (!validateForm()) {
    return;
}

        try {

            if (customerToEdit) {

                await updateCustomer(customer.id, customer);

                toast.success("Customer Updated Successfully!");

            } else {

                await addCustomer(customer);

                toast.success("Customer Added Successfully!");

            }

            setCustomer(emptyCustomer);

            refreshCustomers();

            handleClose();

        } catch (error) {

            console.error(error);

            toast.error("Operation Failed!");

        }

    };

    if (!show) return null;

    return (

        <div
            className="modal d-block"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >

            <div className="modal-dialog modal-lg">

                <div className="modal-content">

                    <div className="modal-header">

                        <h4 className="modal-title">

                            {customerToEdit
                                ? "Edit Customer"
                                : "Add Customer"}

                        </h4>

                        <button
                            className="btn-close"
                            onClick={handleClose}
                        ></button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="modal-body">

                            <div className="row">

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        First Name
                                    </label>

                                    <input
    type="text"
    className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
    name="firstName"
    value={customer.firstName}
    onChange={handleChange}
/>

{errors.firstName && (
    <div className="invalid-feedback">
        {errors.firstName}
    </div>
)}

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Last Name
                                    </label>

                                    <input
    type="text"
    className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
    name="lastName"
    value={customer.lastName}
    onChange={handleChange}
/>

{errors.lastName && (
    <div className="invalid-feedback">
        {errors.lastName}
    </div>
)}

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
    type="email"
    className={`form-control ${errors.email ? "is-invalid" : ""}`}
    name="email"
    value={customer.email}
    onChange={handleChange}
/>

{errors.email && (
    <div className="invalid-feedback">
        {errors.email}
    </div>
)}

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Phone
                                    </label>

                                    <input
    type="text"
    className={`form-control ${errors.phone ? "is-invalid" : ""}`}
    name="phone"
    value={customer.phone}
    onChange={handleChange}
/>

{errors.phone && (
    <div className="invalid-feedback">
        {errors.phone}
    </div>
)}

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Company
                                    </label>

                                   <input
    type="text"
    className={`form-control ${errors.company ? "is-invalid" : ""}`}
    name="company"
    value={customer.company}
    onChange={handleChange}
/>

{errors.company && (
    <div className="invalid-feedback">
        {errors.company}
    </div>
)}

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        City
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="city"
                                        value={customer.city}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>

                        <div className="modal-footer">

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleClose}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >

                                {customerToEdit
                                    ? "Update Customer"
                                    : "Save Customer"}

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default AddCustomerModal;