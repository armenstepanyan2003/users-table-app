import { useState } from 'react';
import './App.css';
import { v4 as uuidv4 } from "uuid";
import Table from "./components/Table";
import AddButton from './components/AddButton';
import AddModal from './components/Modals/AddModal';
import DeleteModal from './components/Modals/DeleteModal';
import EditModal from './components/Modals/EditModal';


function App() {

  const [users, setUsers] = useState([
    { id: uuidv4(), username: "John", email: "John@example.com", phoneNumber: "1234567890" },
    { id: uuidv4(), username: "Artur", email: "Artur@example.com", phoneNumber: "354354354" },
    { id: uuidv4(), username: "Davit", email: "Davit@example.com", phoneNumber: "69828775" },
  ]);

  const [selectedUser, setSelectedUser] = useState(null)


  const [addModalVisible, setAddModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);

  const handleAddUser = (newUser) => {
    setUsers(prev => [...prev, { id: uuidv4(), ...newUser }])
  }
  const openAddModal = () => setAddModalVisible(true);
  const closeAddModal = () => setAddModalVisible(false);


  const openDeleteModal = (user) => {
    setSelectedUser(user);
    setDeleteModalVisible(true);
  }
  const closeDeleteModal = () => setDeleteModalVisible(false);

  const handleDelete = () => {
    if (selectedUser) {
      setUsers(prev => prev.filter(user => user.id !== selectedUser.id))
    }
    closeDeleteModal();
  }


  const openEditModal = (user) => {
    setSelectedUser(user);
    setEditModalVisible(true);
  }
  const closeEditModal = () => setEditModalVisible(false);
  const handleUpdateUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === selectedUser.id ? { ...user, ...updatedUser } : user
      )
    );
    closeEditModal();
  };


  return (
    <div className="w-full min-h-screen flex flex-col items-center p-6 bg-sky-100">
      <h1 className="text-3xl font-bold mb-6 text-sky-900">User Management</h1>
      <AddButton onOpen={openAddModal} />
      <div className="mt-4 w-full max-w-4xl">
        <Table
          users={users}
          onOpenDelete={openDeleteModal}
          onOpenEdit={openEditModal}
        />
      </div>
      <AddModal
        visible={addModalVisible}
        onCancel={closeAddModal}
        onAdd={handleAddUser}
        onOpen={openAddModal}
        title="Add User"
      />
      <DeleteModal
        visible={deleteModalVisible}
        onCancel={closeDeleteModal}
        onOk={handleDelete}
        onOpenDelete={openDeleteModal}
        title="Delete user"
      />
      <EditModal
        visible={editModalVisible}
        onCancel={closeEditModal}
        onOk={handleUpdateUser}
        onOpenEdit={openEditModal}
        user={selectedUser}
        title="Edit User"
      />

    </div>
  );
}

export default App