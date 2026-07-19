import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";

import api from "../services/api";
function AddUserModal({
    show,
    handleClose,
    refreshUsers,
}) {
    const emptyUser = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    role: "SALES_EXECUTIVE",
};

const [user, setUser] = useState(emptyUser);
const handleChange = (e) => {

    const { name, value } = e.target;

    setUser({
        ...user,
        [name]: value,
    });

};
const handleSubmit = async () => {

    try {

        await api.post("/users", user);

        toast.success("User created successfully!");

        refreshUsers();

        handleClose();

        setUser(emptyUser);

    } catch (error) {

        console.error(error);

        toast.error("Failed to create user!");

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

                Add User

            </Modal.Title>

        </Modal.Header>

        <Modal.Body>

            <Form>
                <Form.Group className="mb-3">

    <Form.Label>First Name</Form.Label>

    <Form.Control
        type="text"
        name="firstName"
        value={user.firstName}
        onChange={handleChange}
    />

</Form.Group>
<Form.Group className="mb-3">

    <Form.Label>Last Name</Form.Label>

    <Form.Control
        type="text"
        name="lastName"
        value={user.lastName}
        onChange={handleChange}
    />

</Form.Group>
<Form.Group className="mb-3">

    <Form.Label>Email</Form.Label>

    <Form.Control
        type="email"
        name="email"
        value={user.email}
        onChange={handleChange}
    />

</Form.Group>
<Form.Group className="mb-3">

    <Form.Label>Password</Form.Label>

    <Form.Control
        type="password"
        name="password"
        value={user.password}
        onChange={handleChange}
    />

</Form.Group>
<Form.Group className="mb-3">

    <Form.Label>Phone</Form.Label>

    <Form.Control
        type="text"
        name="phone"
        value={user.phone}
        onChange={handleChange}
    />

</Form.Group>
<Form.Group className="mb-3">

    <Form.Label>Role</Form.Label>

    <Form.Select
        name="role"
        value={user.role}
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

            {/* </Form> */}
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
        Create User
    </Button>

</Modal.Footer>

</Modal>

);

}

export default AddUserModal;
            