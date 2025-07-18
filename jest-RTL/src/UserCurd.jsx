// UserCrud.js
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserCrud() {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    // GET user on load
    axios.get("https://jsonplaceholder.typicode.com/users/1")
      .then(res => {
        setUser(res.data);
        setMessage("");
      })
      .catch(() => setMessage("Error loading user"));
  }, []);

  const handleCreate = async () => {
    const res = await axios.post("https://jsonplaceholder.typicode.com/users", {
      name: "Shiva",
      email: "shiva@example.com",
    });
    setMessage(res.data.message || "User created");
  };

  const handleUpdate = async () => {
    const res = await axios.put("https://jsonplaceholder.typicode.com/users/1", {
      name: "Updated Shiva",
    });
    setMessage(res.data.message || "User updated");
  };

  const handleDelete = async () => {
    const res = await axios.delete("https://jsonplaceholder.typicode.com/users/1");
    setMessage(res.data.message || "User deleted");
  };

  return (
    <>
      {message && <p>{message}</p>}
      {user && <p data-testid="username">Name: {user.name}</p>}

      <button onClick={handleCreate}>Create</button>
      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete</button>
    </>
  );
}
