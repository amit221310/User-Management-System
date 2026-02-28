import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    } else {
      navigate("/login");
    }
  }, [navigate]);

  if (!user) return null; 

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const renderContent = () => {
    switch (user.userType.toLowerCase()) {
      case "student":
        return (
          <>
            <h1> Student Dashboard</h1>
            <UserInfo user={user} />
          </>
        );

      case "teacher":
        return (
          <>
            <h1>Teacher Dashboard</h1>
            <UserInfo user={user} extraFields={["position", "highest"]} />
          </>
        );

      case "admin":
        return (
          <>
            <h1> Admin Dashboard</h1>
            <p>Manage users, courses, and settings here.</p>
          </>
        );

      default:
        return <p>Unknown role</p>;
    }
  };

  return (
    <div style={styles.container}>
      {renderContent()}

      <button style={styles.logoutBtn} onClick={logout}>
        Logout
      </button>
    </div>
  );
}

const UserInfo = ({ user, extraFields = [] }) => (
  <div style={styles.card}>
    <h3>Personal Details</h3>
    <p><strong>ID:</strong> {user.id}</p>
    <p><strong>TID:</strong> {user.tid}</p>
    <p><strong>Name:</strong> {user.name}</p>
    <p><strong>Father Name:</strong> {user.father}</p>
    <p><strong>Mother Name:</strong> {user.mother}</p>
    <p><strong>Gender:</strong> {user.gender}</p>
    <p><strong>Date of Birth:</strong> {user.dob}</p>
    <p><strong>Mobile:</strong> {user.mobile}</p>
    <p><strong>Email:</strong> {user.email}</p>
    <p><strong>Address:</strong> {user.address}</p>
    <p><strong>Languages:</strong> {user.languages?.join(", ")}</p>
    <p><strong>Course:</strong> {user.course}</p>
    {extraFields.includes("position") && <p><strong>Position:</strong> {user.position}</p>}
    {extraFields.includes("highest") && <p><strong>Highest Qualification:</strong> {user.highest}</p>}
  </div>
);

const styles = {
  container: {
    textAlign: "center",
    marginTop: "30px",
  },
  card: {
    maxWidth: "400px",
    width: "90%",
    margin: "20px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
    textAlign: "left"
  },
  logoutBtn: {
    padding: "10px 20px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  }
};

export default Dashboard;