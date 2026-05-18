import { useState, useEffect } from "react";
import Dashboard from "../App";
import "../dashboard.css";

function UpdateStudent({ update, change, selectedStudent, setStudents }) {
  const [name, updatedName] = useState("");
  const [email, updatedEmail] = useState("");
  const [phone, updatedPhone] = useState("");

  useEffect(() => {
    if (selectedStudent) {
      updatedName(selectedStudent.fullName);
      updatedEmail(selectedStudent.email);
      updatedPhone(selectedStudent.phone);
    }
  }, [selectedStudent]);

  const updated = (e) => {
    e.preventDefault();

    const updatedInfo = {
      id: selectedStudent.id,
      fullName: name,
      email: email,
      phone: phone,
    };
    setStudents((prev) => {
      const oldStudent = [...prev];
      const index = oldStudent.findIndex((x) => x.id == updatedInfo.id);

      oldStudent[index] = updatedInfo;

      return oldStudent;
    });
    change("dashboard");
  };

  return (
    <>
      <div className={`page ${update === "edit" ? "active" : ""}`}>
        <div id="edit-form">
          <h2>Update Student</h2>
          <form onSubmit={updated} className="edited-form">
            <label htmlFor="fullName">Full Name</label>
            <input
              value={name}
              type="name"
              id="fullName"
              onChange={(e) => updatedName(e.target.value)}
            />
            <label htmlFor="email">Email</label>
            <input
              value={email}
              type="email"
              id="email"
              onChange={(e) => updatedEmail(e.target.value)}
            />
            <label htmlFor="phone">Phone</label>
            <input
              value={phone}
              type="number"
              id="phone"
              onChange={(e) => updatedPhone(e.target.value)}
            />

            <div className="editForm-actions">
              <button className="save" type="submit">
                Update Student
              </button>
              <button className="cancel" onClick={() => change("dashboard")}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
export default UpdateStudent;
