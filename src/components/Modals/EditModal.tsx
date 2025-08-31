import { useEffect, useState, type FC } from 'react';
import Modal from "../ui/Modal.tsx";
import type { ModalProps } from "../../constants/index.ts";

type EditModalProps = Omit<ModalProps, "children">;

const EditModal: FC<EditModalProps> = ({ visible, onOk, title, onOpenEdit, onCancel, user }) => {
    const [form, setForm] = useState({ username: "", email: "", phoneNumber: "", })
    const [errors, setErrors] = useState({});

    const handleSubmit = () => {
        const newErrors = {};
        if (!form.username) newErrors.username = "Username is required";
        if (!form.email) newErrors.email = "Email is required";
        if (!form.phoneNumber) newErrors.phoneNumber = "phoneNumber is required";

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            onOk?.(form);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    useEffect(() => {
        if (visible &&user) {
            setForm({ username: user.username, email: user.email, phoneNumber: user.phoneNumber });
            setErrors({});
        }
    }, [visible,user]);

    return (
        <Modal visible={visible} onOk={handleSubmit} onCancel={onCancel} onOpenEdit={onOpenEdit} title={title}>
            <form className='flex flex-col gap-4 p-3'>
                <label>Username</label>
                <input
                    type="text"
                    className='border border-gray-500 rounded-lg p-2'
                    name='username'
                    value={form.username}
                    onChange={handleChange}
                />
                {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
                <label>Email</label>
                <input
                    type="text"
                    className='border border-gray-500 rounded-lg p-2'
                    name='email'
                    value={form.email}
                    onChange={handleChange}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                <label>Phone Number</label>
                <input
                    type="text"
                    className='border border-gray-500 rounded-lg p-2'
                    name='phoneNumber'
                    value={form.phoneNumber}
                    onChange={handleChange}
                />
                {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
            </form>
        </Modal>
    );
};

export default EditModal;