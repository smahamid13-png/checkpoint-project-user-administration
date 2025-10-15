import { useState, useEffect } from "react";
import axios from "axios";

interface User {
  _id: string;
  firstName: string;
  LastName: string;
  emailAddress: string;
  password: string;
}

function App() {
   const [users, setUsers] = useState<User[]>([]);
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [emailAddress, setEmailAddress] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const API = "http://localhost:5000";
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get<User[]>("http://localhost:5000/users");
      console.log(response.data);
      setUsers(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch users");
    }
    setLoading(false);
  };

  const addUser = async () => {
    if (!firstName || !lastName || !emailAddress || !password) {
      setError("All fields are required");
      return;
    }
    try {
      const newUser = { firstName, lastName, emailAddress, password };
      await axios.post(`${API}/users`, newUser);
      setFirstName("");
      setLastName("");
      setEmailAddress("");
      setPassword("");
      fetchUsers();
    } catch (err) {
      setError("Failed to add user");
    }
  };

  const deleteUser = async (id: string) => {
    try {
      await axios.delete(`${API}/users/${id}`);
      fetchUsers();
    } catch (err) {
      setError("Failed to delete user");
    }
  };
  
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>User Management</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div>
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email Address"
          value={emailAddress}
          onChange={(e) => setEmailAddress(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={addUser}>Add User</button>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user._id}>
              {user.firstName} {user.LastName} - {user.emailAddress}
              <button onClick={() => deleteUser(user._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
