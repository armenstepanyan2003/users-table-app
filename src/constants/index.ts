export interface ButtonProps {
    btnType?: "primary" | "default" | "dashed" | "text" | "link";
    size?: "large" | "default" | "small";
    title?: string;
}


export interface ModalProps {
    visible: boolean;
    onOk: () => void;
    onCancel: () => void;
    onOpen: () => void;
    title: string;
    content: React.ReactNode;
}