import { useState } from "react";
import Dashboard from "../App";
import "../dashboard.css";

function AddStudent({ view, change, saveStudent }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      fullName: name,
      email: email,
      phone: phone,
    };

    saveStudent(newStudent);
    setName("");
    setEmail("");
    setPhone("");

    change("dashboard");
  };

  return (
    <>
      <div className={`page ${view === "add" ? "active" : ""}`}>
        <div id="add-form">
          <h2>Add Student</h2>
          <form onSubmit={handleSubmit} className="form">
            <label htmlFor="fullName">Full Name</label>
            <input
              value={name}
              type="text"
              id="fullName"
              onChange={(e) => setName(e.target.value)}
              required
            />
            <label htmlFor="email">Email</label>
            <input
              value={email}
              type="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="phone">Phone</label>
            <input
              value={phone}
              type="number"
              id="phone"
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <div className="form-actions">
              <button className="save" type="submit">
                Save Student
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
export default AddStudent;
