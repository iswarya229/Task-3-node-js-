import React, { useState } from "react";

function App() {
  const [users, setUsers] = useState([
    { name: "Arjun", email: "arjun@gmail.com", phone: "9876543210", company: "TechNova" },
    { name: "Sneha", email: "sneha@gmail.com", phone: "9123456780", company: "InnoSoft" },
    { name: "Rahul", email: "rahul@gmail.com", phone: "9988776655", company: "SkyTech" },
    { name: "Divya", email: "divya@gmail.com", phone: "9012345678", company: "BrightLabs" },
    { name: "Karan", email: "karan@gmail.com", phone: "8899776655", company: "CodeWorks" },
    { name: "Nila", email: "nila@gmail.com", phone: "9090909090", company: "NextGen" }
  ]);

  const [search, setSearch] = useState("");

  const sortAZ = () => {
    const sorted = [...users].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    setUsers(sorted);
  };

  const sortZA = () => {
    const sorted = [...users].sort((a, b) =>
      b.name.localeCompare(a.name)
    );
    setUsers(sorted);
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );


  const mainStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
    background: "#f4f7fb",
    minHeight: "100vh"
  };

  const controlsStyle = {
    marginBottom: "20px",
    textAlign: "center"
  };

  const inputStyle = {
    padding: "8px",
    width: "200px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  };

  const buttonStyle = {
    padding: "8px 12px",
    margin: "5px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer"
  };

  const containerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 300px))",
    justifyContent: "center",
    gap: "20px",
    width: "100%",
    maxWidth: "900px"
  };

  const cardStyle = {
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
    textAlign: "center"
  };

  return (
    <div style={mainStyle}>
      <h1>User Directory</h1>

      <div style={controlsStyle}>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />
        <br />
        <button style={buttonStyle} onClick={sortAZ}>Sort A-Z</button>
        <button style={buttonStyle} onClick={sortZA}>Sort Z-A</button>
      </div>

      <div style={containerStyle}>
        {filteredUsers.map((user, index) => (
          <div style={cardStyle} key={index}>
            <h3>{user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Company:</strong> {user.company}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;