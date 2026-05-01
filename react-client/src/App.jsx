import { useEffect, useState } from "react";
import {
  getUsers,
  addUserApi,
  deleteUserApi,
} from "./api/userApi";
import UserList from "./components/UserList";
import Test from "./Test.jsx";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [show, setShow] = useState(false);
  const [showList, setShowList] = useState(false);

  // 🔥 GET USERS
  // useEffect(() => {
  //   if (!showList) return;

  //   const fetchUsers = async () => {
  //     try {
  //       const res = await getUsers();
  //       setUsers(res.data);
  //     } catch (err) {
  //       console.error("Error fetching users:", err);
  //     }
  //   };

  //   fetchUsers();
  // }, [showList]);

  useEffect(() => {
  if (!showList) return;

  if (users.length > 0) return; // 👈 ADD THIS

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  fetchUsers();
}, [showList]);

  // 🔥 ADD USER
  const addUser = async () => {
    if (!name.trim()) {
      alert("User name cannot be empty");
      return;
    }

    const userExists = users.some(
      (user) => user.name.toLowerCase() === name.toLowerCase()
    );

    if (userExists) {
      alert("User already exists");
      return;
    }

    try {
      const res = await addUserApi(name);
      console.log("POST response:", res.data);
      //setUsers([...users, res.data]); // ✅ new reference
      setUsers(prev => [...prev, res.data]);
      setName("");
    } catch (err) {
      console.error("Error adding user:", err);
    }
  };

  // 🔥 DELETE USER
  const removeUser = async (id) => {
    try {
      await deleteUserApi(id);
      setUsers(users.filter((user) => user.id !== id)); // ✅ new array
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  return (
    <div style={{ padding: "40px 50px 50px 20px" }}>
      <h2>Test Component Toggle</h2>

      <button onClick={() => setShow((prev) => !prev)}>
        Toggle Test Component
      </button>

      <button onClick={() => setShowList((prev) => !prev)}>
        Toggle User List
      </button>

      {show && <Test />}

      <h2>User Manager</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />

      <button onClick={addUser}>Add User</button>

      {showList && (
        <UserList users={users} onDelete={removeUser} />
      )}
    </div>
  );
}

export default App;