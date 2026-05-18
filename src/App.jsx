import { useState, useEffect } from "react";
import "./dashboard.css";
import AddStudent from "./Pages/add";
import UpdateStudent from "./Pages/edit";

function Dashboard() {
  const [form, addForm] = useState("dashboard");
  const [list, editList] = useState("dashboard");

  const [selectedStudent, setSelected] = useState();

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("student_data");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("student_data", JSON.stringify(students));
  }, [students]);

  const handleDelete = (id) => {
    const clearStudent = students.filter((student) => student.id !== id);
    setStudents(clearStudent);
  };

  return (
    <>
      <section
        id="dashboard"
        className={`page ${form === "dashboard" && list === "dashboard" ? "active" : ""}`}
      >
        <header id="head">
          <h1>Student Dashboard</h1>
          <button onClick={() => addForm("add")} className="add-btn">
            Add New Student
          </button>
        </header>
        <div id="search">
          <input
            type="text"
            id="searchInput"
            placeholder="Search by name or email..."
          />
        </div>
        <div id="table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="tableBody">
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.fullName}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>
                    <div className="action-btn">
                      <button
                        onClick={() => {
                          setSelected(student);
                          editList("edit");
                        }}
                        className="edit-btn"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(student.id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <AddStudent
        view={form}
        change={addForm}
        saveStudent={(newStudent) => setStudents([...students, newStudent])}
      />
      <UpdateStudent
        update={list}
        change={editList}
        selectedStudent={selectedStudent}
        setStudents={setStudents}
      />
    </>
  );
}

export default Dashboard;
