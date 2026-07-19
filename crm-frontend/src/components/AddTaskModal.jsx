import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";

import {
    addTask,
    updateTask,
} from "../services/taskService";

function AddTaskModal({
    show,
    handleClose,
    refreshTasks,
    taskToEdit,
}) {

    const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    dueDate: "",
    status: "PENDING",
    priority: "MEDIUM",
});

const handleChange = (e) => {

    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
    });

};

const handleSubmit = async () => {

    if (
        !formData.title ||
        !formData.description ||
        !formData.assignedTo ||
        !formData.dueDate
    ) {

        toast.error("Please fill all fields!");

        return;

    }

    try {

        if (taskToEdit) {

            await updateTask(
                taskToEdit.id,
                formData
            );

            toast.success("Task updated successfully!");

        } else {

            await addTask(formData);

            toast.success("Task added successfully!");

        }

        refreshTasks();

        handleClose();

    } catch (error) {

        console.error(error);

        toast.error("Operation failed!");

    }

};

useEffect(() => {

    if (taskToEdit) {

        setFormData({
            ...taskToEdit,
            dueDate:
                taskToEdit.dueDate || "",
        });

    } else {

        setFormData({
            title: "",
            description: "",
            assignedTo: "",
            dueDate: "",
            status: "PENDING",
            priority: "MEDIUM",
        });

    }

}, [taskToEdit]);

//old code

    return (

        <Modal
            show={show}
            onHide={handleClose}
            centered
        >

            <Modal.Header closeButton>

                <Modal.Title>

    {taskToEdit
        ? "Edit Task"
        : "Add Task"}

</Modal.Title>

            </Modal.Header>

            <Modal.Body>

    <Form>

        <Form.Group className="mb-3">

            <Form.Label>
                Task Title
            </Form.Label>

            <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter Task Title"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
                Description
            </Form.Label>

            <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter Description"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
                Assigned To
            </Form.Label>

            <Form.Control
                type="text"
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                placeholder="Assign Task To"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
                Due Date
            </Form.Label>

            <Form.Control
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
                Status
            </Form.Label>

            <Form.Select
                name="status"
                value={formData.status}
                onChange={handleChange}
            >

                <option>PENDING</option>

                <option>IN_PROGRESS</option>

                <option>COMPLETED</option>

            </Form.Select>

        </Form.Group>

        <Form.Group>

            <Form.Label>
                Priority
            </Form.Label>

            <Form.Select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
            >

                <option>LOW</option>

                <option>MEDIUM</option>

                <option>HIGH</option>

            </Form.Select>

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
        {taskToEdit
            ? "Update Task"
            : "Add Task"}
    </Button>

</Modal.Footer>

        </Modal>

    );

}

export default AddTaskModal;