import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";

import {
    addOpportunity,
    updateOpportunity,
} from "../services/opportunityService";

function AddOpportunityModal({
    show,
    handleClose,
    refreshOpportunities,
    opportunityToEdit,
})  {

    const [formData, setFormData] = useState({
    opportunityName: "",
    customerName: "",
    email: "",
    company: "",
    amount: "",
    stage: "Prospecting",
    expectedCloseDate: "",
});

const handleChange = (e) => {

    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
    });

};

const handleSubmit = async () => {

    if (
        !formData.opportunityName ||
        !formData.customerName ||
        !formData.email ||
        !formData.company ||
        !formData.amount ||
        !formData.expectedCloseDate
    ) {

        toast.error("Please fill all fields!");

        return;

    }

    try {

        if (opportunityToEdit) {

            await updateOpportunity(
                opportunityToEdit.id,
                formData
            );

            toast.success("Opportunity updated successfully!");

        } else {

            await addOpportunity(formData);

            toast.success("Opportunity added successfully!");

        }

        refreshOpportunities();

        handleClose();

    } catch (error) {

        console.error(error);

        toast.error("Operation failed!");

    }

};
useEffect(() => {

    if (opportunityToEdit) {

        setFormData({
            ...opportunityToEdit,
            expectedCloseDate:
                opportunityToEdit.expectedCloseDate
                    ?.split("T")[0] || "",
        });

    } else {

        setFormData({
            opportunityName: "",
            customerName: "",
            email: "",
            company: "",
            amount: "",
            stage: "Prospecting",
            expectedCloseDate: "",
        });

    }

}, [opportunityToEdit]);

//old code

    return (

        <Modal
            show={show}
            onHide={handleClose}
            centered
        >

            <Modal.Header closeButton>

               <Modal.Title>
    {opportunityToEdit
        ? "Edit Opportunity"
        : "Add Opportunity"}
</Modal.Title>

            </Modal.Header>
<Modal.Body>

    <Form>

        <Form.Group className="mb-3">

            <Form.Label>
                Opportunity Name
            </Form.Label>

            <Form.Control
                type="text"
                name="opportunityName"
                value={formData.opportunityName}
                onChange={handleChange}
                placeholder="Enter Opportunity Name"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
                Customer Name
            </Form.Label>

            <Form.Control
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Enter Customer Name"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
                Email
            </Form.Label>

            <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
                Company
            </Form.Label>

            <Form.Control
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Enter Company"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
                Amount
            </Form.Label>

            <Form.Control
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter Amount"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
                Stage
            </Form.Label>

            <Form.Select
                name="stage"
                value={formData.stage}
                onChange={handleChange}
            >

                <option>Prospecting</option>

                <option>Qualified</option>

                <option>Proposal</option>

                <option>Negotiation</option>

                <option>Won</option>

                <option>Lost</option>

            </Form.Select>

        </Form.Group>

        <Form.Group>

            <Form.Label>
                Expected Close Date
            </Form.Label>

            <Form.Control
                type="date"
                name="expectedCloseDate"
                value={formData.expectedCloseDate}
                onChange={handleChange}
            />

        </Form.Group>

    </Form>

</Modal.Body>

            <Modal.Footer>

    <Button
        variant="secondary"
        onClick={handleClose}
    >
        Cancel
    </Button>

    <Button
        variant="primary"
        onClick={handleSubmit}
    >
        {opportunityToEdit
            ? "Update Opportunity"
            : "Add Opportunity"}
    </Button>

</Modal.Footer>

        </Modal>

    );

}

export default AddOpportunityModal;