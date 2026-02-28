import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function FormInput({ label, field, type = "text", formData, setFormData }) {
  return (
    <div className="mb-2">
      <label className="form-label">{label}</label>
      <input type={type}className="form-control" value={formData[field] ?? ""} onChange={(e) =>
          setFormData((prev) => ({ ...prev, [field]: e.target.value }))
        }
      />
    </div>
  );
}

function Admin() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8081/users");
      setUsers(res.data);
    } catch (err) {
      setError("Failed to fetch users");
    }
  };

  const viewUser = (user) => {
    setSelectedUser({ ...user });
    setIsEditing(false);
    setFormData({ ...user });
  };

  const editUser = (user) => {
    setSelectedUser({ ...user });
    setIsEditing(true);
    setFormData({ ...user });
  };

  const updateUser = async () => {
    try {
      await axios.put(
        `http://localhost:8081/updateuser/${selectedUser.id}`,
        formData
      );
      alert("Updated Successfully");
      fetchUsers();
      setIsEditing(false);
      setSelectedUser(null);
    } catch (err) {
      setError("Update failed: " + (err.response?.data?.message || err.message));
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:8081/delete-user/${id}`);
      fetchUsers();
      setSelectedUser(null);
    } catch (err) {
      setError("Delete failed");
    }
  };

  return (
    <div className="container mt-4">
      <div  style={{ display: 'flex', justifyContent: 'flex-end'}}>
        <button onClick={() => navigate("/signup")} className='btn btn-danger px-4 w-8 text-decoration-none'>Logout</button>     
      </div>
      <h2>Admin Panel</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>User Type</th>
            <th width="250">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.userType}</td>
              <td>
                <button className="btn btn-light text-dark border me-2" onClick={() => viewUser(user)}>View</button>
                <button className="btn btn-light text-dark border me-2" onClick={() => editUser(user)}>Edit</button>
                <button className="btn btn-light text-dark border" onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedUser && (
        <div className="card mt-4 p-4 shadow">
          <h4>{isEditing ? "Edit User" : "User Details"}</h4>

          {isEditing ? (
            <>
              {selectedUser.userType === "student" && (
                <>
                  <FormInput label="Name" field="name" formData={formData} setFormData={setFormData} />
                  <FormInput label="Father Name" field="father" formData={formData} setFormData={setFormData} />
                  <FormInput label="Mother Name" field="mother" formData={formData} setFormData={setFormData} />
                  <FormInput label="Address" field="address" formData={formData} setFormData={setFormData} />
                  <FormInput label="Mobile" field="mobile" formData={formData} setFormData={setFormData} />
                  <FormInput label="Email" field="email" formData={formData} setFormData={setFormData} />
                  <FormInput label="DOB" field="dob" type="date" formData={formData} setFormData={setFormData} />
                  <FormInput label="Course" field="course" formData={formData} setFormData={setFormData} />
                  <FormInput label="Gender" field="gender" formData={formData} setFormData={setFormData} />
                  <FormInput label="Language" field="language" formData={formData} setFormData={setFormData} />

                  <div className="mb-2">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={formData.password ?? ""}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, password: e.target.value }))
                      }
                    />
                  </div>
                </>
              )}

              {selectedUser.userType === "teacher" && (
                <>
                  <FormInput label="Teacher ID" field="tid" formData={formData} setFormData={setFormData} />
                  <FormInput label="Name" field="name" formData={formData} setFormData={setFormData} />
                  <FormInput label="Father Name" field="father" formData={formData} setFormData={setFormData} />
                  <FormInput label="Mother Name" field="mother" formData={formData} setFormData={setFormData} />
                  <FormInput label="Address" field="address" formData={formData} setFormData={setFormData} />
                  <FormInput label="Mobile" field="mobile" formData={formData} setFormData={setFormData} />
                  <FormInput label="Email" field="email" formData={formData} setFormData={setFormData} />
                  <FormInput label="DOB" field="dob" type="date" formData={formData} setFormData={setFormData} />
                  <FormInput label="Course" field="course" formData={formData} setFormData={setFormData} />
                  <FormInput label="Gender" field="gender" formData={formData} setFormData={setFormData} />
                  <FormInput label="Language" field="language" formData={formData} setFormData={setFormData} />
                  <FormInput label="Position" field="position" formData={formData} setFormData={setFormData} />
                  <FormInput label="Highest Qualification" field="highest" formData={formData} setFormData={setFormData} />

                  <div className="mb-2">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={formData.password ?? ""}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, password: e.target.value }))
                      }
                    />
                  </div>
                </>
              )}


              <button className="btn btn-success mt-3 me-2" onClick={updateUser}>Update</button>
            </>
          ) : (
            <>
              <p>
                <strong>User Type:</strong> {selectedUser.userType}
              </p>

              {selectedUser.userType === "teacher" && (
                <>
                  <p>
                    <strong>Teacher ID:</strong> {selectedUser.tid}
                  </p>
                  <p>
                    <strong>Name:</strong> {selectedUser.name}
                  </p>
                  <p>
                    <strong>Father Name:</strong> {selectedUser.father}
                  </p>
                  <p>
                    <strong>Mother Name:</strong> {selectedUser.mother}
                  </p>
                  <p>
                    <strong>Address:</strong> {selectedUser.address}
                  </p>
                  <p>
                    <strong>Mobile:</strong> {selectedUser.mobile}
                  </p>
                  <p>
                    <strong>Email:</strong> {selectedUser.email}
                  </p>
                  <p>
                    <strong>DOB:</strong> {selectedUser.dob}
                  </p>
                  <p>
                    <strong>Course:</strong> {selectedUser.course}
                  </p>
                  <p>
                    <strong>Gender:</strong> {selectedUser.gender}
                  </p>
                  <p>
                    <strong>Language:</strong> {selectedUser.language}
                  </p>
                  <p>
                    <strong>Position:</strong> {selectedUser.position}
                  </p>
                  <p>
                    <strong>Highest Qualification:</strong>{" "}
                    {selectedUser.highest}
                  </p>
                  <p>
                    <strong>Password:</strong> ********
                  </p>
                </>
              )}

              {selectedUser.userType === "student" && (
                <>
                  <p>
                    <strong>Name:</strong> {selectedUser.name}
                  </p>
                  <p>
                    <strong>Father Name:</strong> {selectedUser.father}
                  </p>
                  <p>
                    <strong>Mother Name:</strong> {selectedUser.mother}
                  </p>
                  <p>
                    <strong>Address:</strong> {selectedUser.address}
                  </p>
                  <p>
                    <strong>Mobile:</strong> {selectedUser.mobile}
                  </p>
                  <p>
                    <strong>Email:</strong> {selectedUser.email}
                  </p>
                  <p>
                    <strong>DOB:</strong> {selectedUser.dob}
                  </p>
                  <p>
                    <strong>Course:</strong> {selectedUser.course}
                  </p>
                  <p>
                    <strong>Gender:</strong> {selectedUser.gender}
                  </p>
                  <p>
                    <strong>Language:</strong> {selectedUser.language}
                  </p>
                  <p>
                    <strong>Password:</strong> ********
                  </p>
                </>
              )}
            </>
          )}

          <button className="btn btn-secondary mt-3" onClick={() => setSelectedUser(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default Admin;