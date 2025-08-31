import * as React from "react";
import type { ModalProps } from "../../constants";

const Modal: React.FC<ModalProps> = ({ onCancel, visible, title, onOk, children }) => {
    
    return (
        <div>
            {visible && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="flex flex-col bg-white w-[500px]  rounded shadow-lg z-50">
                        <div className="flex items-center justify-between p-3 border-b border-gray-300">
                            <p className="text-lg font-semibold">{title}</p>
                            <button onClick={onCancel}>X</button>
                        </div>
                        <div className="p text-gray-800">
                            {children}
                        </div>
                        <div className="flex items-center justify-end gap-4 p-3 border-t border-gray-200">
                            <button onClick={onCancel} className="px-4 py-2 border rounded hover:bg-gray-100">Cancel</button>
                            <button onClick={onOk} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">OK</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Modal;   