import { useState, type FC } from 'react';
import Modal from "../ui/Modal.tsx";
import type { ModalProps } from "../../constants/index.ts";

type EditModalProps = Omit<ModalProps, "children">;

const AddModal: FC<EditModalProps> = ({ visible, title, onOpen, onCancel, onAdd }) => {
    const [form, setForm] = useState({ username: "", email: "", phoneNumber: "" });
    const [errors, setErrors] = useState({});

    const handleSubmit = () => {
        const newErrors = {};
        if (!form.username) newErrors.username = "Username is required";
        if (!form.email) newErrors.email = "Email is required";
        if (!form.phoneNumber) newErrors.phoneNumber = "phoneNumber is required";

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            onAdd(form);
            setForm({ username: "", email: "", phoneNumber: "" });
            onCancel();
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({});
    };

    const handleCancel = () => {
        setForm({ username: "", email: "", phoneNumber: "" });
        setErrors({});
        onCancel();
    };

    return (
        <Modal visible={visible} onOk={handleSubmit} onCancel={handleCancel} onOpen={onOpen} title={title}>
            <form className='flex flex-col gap-4 p-3'>
                <label>Username</label>
                <input
                    type="text"
                    name='username'
                    value={form.username}
                    onChange={handleChange}
                    className='border border-gray-500 rounded-lg p-2'
                />
                {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
                <label>Email</label>
                <input
                    type="text"
                    name='email'
                    value={form.email}
                    onChange={handleChange}
                    className='border border-gray-500 rounded-lg p-2'
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                <label>Phone Number</label>
                <input
                    type="text"
                    name='phoneNumber'
                    value={form.phoneNumber}
                    onChange={handleChange}
                    className='border border-gray-500 rounded-lg p-2'
                />
                {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
            </form>
        </Modal>
    );
};

export default AddModal;