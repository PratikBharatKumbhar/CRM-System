import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
    addLead,
    updateLead,
} from "../services/leadService";

const emptyLead = {

    firstName: "",

    lastName: "",

    email: "",

    phone: "",

    company: "",

    source: "",

    status: "NEW",

    assignedTo: ""

};

function AddLeadModal({

    show,

    handleClose,

    refreshLeads,

    leadToEdit,

}) {

    const [lead, setLead] = useState(emptyLead);

    const [errors, setErrors] = useState({});

    useEffect(() => {

        if (leadToEdit) {

            setLead(leadToEdit);

        } else {

            setLead(emptyLead);

        }

    }, [leadToEdit, show]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setLead({

            ...lead,

            [name]: value,

        });

        setErrors({

            ...errors,

            [name]: "",

        });

    };

    const validateForm = () => {

        let newErrors = {};

        if (lead.firstName.trim().length < 2) {

            newErrors.firstName =
                "First Name must be at least 2 characters.";

        }

        if (lead.lastName.trim().length < 2) {

            newErrors.lastName =
                "Last Name must be at least 2 characters.";

        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(lead.email)) {

            newErrors.email =
                "Please enter a valid email.";

        }

        const phoneRegex =
            /^[0-9]{10}$/;

        if (!phoneRegex.test(lead.phone)) {

            newErrors.phone =
                "Phone number must contain exactly 10 digits.";

        }

        if (lead.company.trim() === "") {

            newErrors.company =
                "Company is required.";

        }

        if (lead.source.trim() === "") {

            newErrors.source =
                "Source is required.";

        }

        if (lead.assignedTo.trim() === "") {

            newErrors.assignedTo =
                "Assigned To is required.";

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

            if (leadToEdit) {

                await updateLead(
                    lead.id,
                    lead
                );

                toast.success(
                    "Lead Updated Successfully!"
                );

            } else {

                await addLead(lead);

                toast.success(
                    "Lead Added Successfully!"
                );

            }

            setLead(emptyLead);

            refreshLeads();

            handleClose();

        } catch (error) {

            console.error(error);

            toast.error(
                "Operation Failed!"
            );

        }

    };
    return (
        <div
            className={`modal fade ${show ? "show d-block" : ""}`}
            tabIndex="-1"
            style={{
                backgroundColor: "rgba(0,0,0,0.5)",
            }}
        >
            <div className="modal-dialog modal-lg">
                <div className="modal-content">

                    <div className="modal-header">

                        <h5 className="modal-title">
                            {leadToEdit ? "Edit Lead" : "Add Lead"}
                        </h5>

                        <button
                            type="button"
                            className="btn-close"
                            onClick={handleClose}
                        ></button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="modal-body">

                            <div className="row">

                                {/* First Name */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        First Name
                                    </label>

                                    <input
                                        type="text"
                                        className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
                                        name="firstName"
                                        value={lead.firstName}
                                        onChange={handleChange}
                                    />

                                    <div className="invalid-feedback">
                                        {errors.firstName}
                                    </div>

                                </div>

                                {/* Last Name */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Last Name
                                    </label>

                                    <input
                                        type="text"
                                        className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
                                        name="lastName"
                                        value={lead.lastName}
                                        onChange={handleChange}
                                    />

                                    <div className="invalid-feedback">
                                        {errors.lastName}
                                    </div>

                                </div>

                                {/* Email */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        className={`form-control ${errors.email ? "is-invalid" : ""}`}
                                        name="email"
                                        value={lead.email}
                                        onChange={handleChange}
                                    />

                                    <div className="invalid-feedback">
                                        {errors.email}
                                    </div>

                                </div>

                                {/* Phone */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Phone
                                    </label>

                                    <input
                                        type="text"
                                        className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                                        name="phone"
                                        value={lead.phone}
                                        onChange={handleChange}
                                    />

                                    <div className="invalid-feedback">
                                        {errors.phone}
                                    </div>

                                </div>

                                {/* Company */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Company
                                    </label>

                                    <input
                                        type="text"
                                        className={`form-control ${errors.company ? "is-invalid" : ""}`}
                                        name="company"
                                        value={lead.company}
                                        onChange={handleChange}
                                    />

                                    <div className="invalid-feedback">
                                        {errors.company}
                                    </div>

                                </div>

                                {/* Source */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Source
                                    </label>

                                    <select
                                        className={`form-select ${errors.source ? "is-invalid" : ""}`}
                                        name="source"
                                        value={lead.source}
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select Source
                                        </option>

                                        <option value="Website">
                                            Website
                                        </option>

                                        <option value="LinkedIn">
                                            LinkedIn
                                        </option>

                                        <option value="Referral">
                                            Referral
                                        </option>

                                        <option value="Facebook">
                                            Facebook
                                        </option>

                                        <option value="Instagram">
                                            Instagram
                                        </option>

                                        <option value="Walk-In">
                                            Walk-In
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>

                                    </select>

                                    <div className="invalid-feedback">
                                        {errors.source}
                                    </div>

                                </div>

                                {/* Status */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Status
                                    </label>

                                    <select
                                        className="form-select"
                                        name="status"
                                        value={lead.status}
                                        onChange={handleChange}
                                    >

                                        <option value="NEW">
                                            NEW
                                        </option>

                                        <option value="CONTACTED">
                                            CONTACTED
                                        </option>

                                        <option value="QUALIFIED">
                                            QUALIFIED
                                        </option>

                                        <option value="LOST">
                                            LOST
                                        </option>

                                    </select>

                                </div>

                                {/* Assigned To */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Assigned To
                                    </label>

                                    <input
                                        type="text"
                                        className={`form-control ${errors.assignedTo ? "is-invalid" : ""}`}
                                        name="assignedTo"
                                        value={lead.assignedTo}
                                        onChange={handleChange}
                                    />

                                    <div className="invalid-feedback">
                                        {errors.assignedTo}
                                    </div>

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
                                {leadToEdit ? "Update Lead" : "Save Lead"}
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default AddLeadModal;