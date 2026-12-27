import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchStudents = async () => {
    const response = await axios.get(API);
    setStudents(response.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const student = { name, email, department };

    if (editId) {
      await axios.put(`${API}/${editId}`, student);
    } else {
      await axios.post(API, student);
    }

    setName("");
    setEmail("");
    setDepartment("");
    setEditId(null);
    fetchStudents();
  };

  const handleEdit = (student) => {
    setName(student.name);
    setEmail(student.email);
    setDepartment(student.department);
    setEditId(student.id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchStudents();
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Student Name" value={name}
          onChange={(e) => setName(e.target.value)} required />

        <input placeholder="Email" type="email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />

        <input placeholder="Department" value={department}
          onChange={(e) => setDepartment(e.target.value)} required />

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <input placeholder="Search Student..." value={search}
        onChange={(e) => setSearch(e.target.value)} />

      <h2>Student List</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>
                <button onClick={() => handleEdit(student)}>Edit</button>
                <button onClick={() => handleDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
