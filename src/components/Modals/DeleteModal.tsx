import { type FC } from 'react';
import Modal from "../ui/Modal.tsx";
import type { ModalProps } from "../../constants/index.ts";

type EditModalProps = Omit<ModalProps, "children">;
    
const DeleteModal: FC<EditModalProps> = ({ visible, onOk, title, onOpenDelete, onCancel }) => {
    return (
        <Modal visible={visible} onOk={onOk} onCancel={onCancel} onOpenDelete={onOpenDelete} title={title}>
            <div>
                <p>Are you sure?</p>
            </div>
        </Modal>
    );
};

export default DeleteModal;