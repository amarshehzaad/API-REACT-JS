import "./App.css";
import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  // 1. Fetching initial data
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((result) => result.json())
      .then((resp) => {
        setData(resp);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  // 2. Deleting a user
  function deleteUser(id) {
    // Fixed: Added the missing "/" in the URL
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    })
      .then((result) => result.json())
      .then(() => {
        // Fixed: Instead of setting data to the empty API response,
        // we filter out the deleted user locally from our React state!
        const updatedList = data.filter((user) => user.id !== id);
        setData(updatedList);
      })
      .catch((err) => console.error("Error deleting user:", err));
  }

  return (
    <div className="App">
      <h1>DELETE API LIST</h1>
      <table border="1" style={{ margin: "0 auto", borderCollapse: "collapse", width: "80%" }}>
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>username</th>
            <th>email</th>
            <th>action</th> {/* Added action header for the button */}
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            // Fixed: Changed key={item.i} to key={item.id}
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.username}</td>
              <td>{item.email}</td>
              <td>
                <button 
                  onClick={() => deleteUser(item.id)}
                  style={{ backgroundColor: "black", color: "white", border: "none", padding: "5px 10px", cursor: "pointer", borderRadius: "4px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;