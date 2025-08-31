import Button from "./ui/Button";

const AddButton = ({onOpen }) => {
    return (
        <div className="flex items-end justify-end">
            <Button title="Add User" btnType="primary" onClick={onOpen} />
        </div>
    );
};

export default AddButton;