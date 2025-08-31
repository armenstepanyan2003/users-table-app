import Button from "./ui/Button";

const Table = ({ users, onOpenDelete, onOpenEdit }) => {
    return (
        <div className="overflow-x-auto shadow-lg rounded-lg bg-white">
            <table className="min-w-full table-auto border-collapse">
                <thead className="bg-sky-500 text-white">
                    <tr>
                        <th className="px-4 py-2 text-left">Username</th>
                        <th className="px-4 py-2 text-left">Email</th>
                        <th className="px-4 py-2 text-left">Phone Number</th>
                        <th className="px-4 py-2 text-left">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id} className="bg-sky-50">
                            <td className="px-4 py-2">{user.username}</td>
                            <td className="px-4 py-2">{user.email}</td>
                            <td className="px-4 py-2">{user.phoneNumber}</td>
                            <td className="px-4 py-2 flex gap-2">
                                <Button title="Edit" btnType="primary" onClick={() => onOpenEdit(user)} />
                                <Button title="Delete" btnType="primary" onClick={() => onOpenDelete(user)} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;