import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";

import { updateUser } from "../services/userService";

function EditUserModal({
    show,
    handleClose,
    user,
    refreshUsers,
}) {
    const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    role: "",
    active: true,
});
useEffect(() => {

    if (user) {

        setFormData({
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            role: user.role,
            active: user.active,
        });

    }

}, [user]);
const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value,
    });

};
const handleSubmit = async () => {

    if (
        !formData.firstName ||
        !formData.lastName ||
        !formData.phone
    ) {

        toast.error("Please fill all fields!");

        return;

    }

    try {

        await updateUser(user.id, {
            ...user,
            ...formData,
        });

        toast.success("User updated successfully!");

        refreshUsers();

        handleClose();

    } catch (error) {

        console.error(error);

        toast.error("Failed to update user!");

    }

};
return (

    <Modal
        show={show}
        onHide={handleClose}
        centered
    >

        <Modal.Header closeButton>

            <Modal.Title>

                Edit User

            </Modal.Title>

        </Modal.Header>

        <Modal.Body>

            <Form>
                <Form.Group className="mb-3">
    <Form.Label>First Name</Form.Label>

    <Form.Control
        type="text"
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
    />
</Form.Group>

<Form.Group className="mb-3">
    <Form.Label>Last Name</Form.Label>

    <Form.Control
        type="text"
        name="lastName"
        value={formData.lastName}
        onChange={handleChange}
    />
</Form.Group>

<Form.Group className="mb-3">
    <Form.Label>Email</Form.Label>

    <Form.Control
        type="email"
        value={user?.email}
        readOnly
    />
</Form.Group>

<Form.Group className="mb-3">
    <Form.Label>Phone</Form.Label>

    <Form.Control
        type="text"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
    />

    
</Form.Group>
<Form.Group className="mb-3">

    <Form.Label>

        Role

    </Form.Label>

    <Form.Select
        name="role"
        value={formData.role}
        onChange={handleChange}
    >
        <option value="MANAGER">
            MANAGER
        </option>

        <option value="SALES_EXECUTIVE">
            SALES_EXECUTIVE
        </option>

    </Form.Select>

</Form.Group>
<Form.Group className="mb-3">

    <Form.Check
        type="checkbox"
        label="Active"
        name="active"
        checked={formData.active}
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
        Save Changes
    </Button>

</Modal.Footer>

</Modal>

);
}

export default EditUserModal;