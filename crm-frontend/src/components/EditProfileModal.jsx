import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";

import { updateProfile } from "../services/profileService";

function EditProfileModal({
    show,
    handleClose,
    user,
    refreshProfile,
}) { 
    const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
});
useEffect(() => {

    if (user) {

        setFormData({
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
        });

    }

}, [user]);
const handleChange = (e) => {

    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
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

        await updateProfile(user.id, {
            ...user,
            ...formData,
        });

        toast.success("Profile updated successfully!");

        refreshProfile();

        handleClose();

    } catch (error) {

        console.error(error);

        toast.error("Failed to update profile!");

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

                    Edit Profile

                </Modal.Title>

            </Modal.Header>

            <Modal.Body>

    <Form>

        <Form.Group className="mb-3">

            <Form.Label>

                First Name

            </Form.Label>

            <Form.Control
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>

                Last Name

            </Form.Label>

            <Form.Control
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>

                Email

            </Form.Label>

            <Form.Control
                type="email"
                value={user?.email}
                readOnly
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>

                Phone

            </Form.Label>

            <Form.Control
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
            />

        </Form.Group>

        <Form.Group>

            <Form.Label>

                Role

            </Form.Label>

            <Form.Control
                type="text"
                value={user?.role}
                readOnly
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
        Update Profile
    </Button>

</Modal.Footer>

        </Modal>

    );

}

export default EditProfileModal;