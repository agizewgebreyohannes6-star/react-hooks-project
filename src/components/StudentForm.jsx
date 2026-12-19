
import { useState, useRef } from "react";

function StudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const nameInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !department) {
      alert("Please fill in all fields!");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      email,
      department,
    };

    onAddStudent(newStudent);

    setName("");
    setEmail("");
    setDepartment("");

    nameInputRef.current.focus();
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>Register New Student</h2>

      <input
        ref={nameInputRef}
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Student Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="">Select Department</option>
        <option value="Computer Science">Computer Science</option>
        <option value="Information Technology">
          Information Technology
        </option>
        <option value="Software Engineering">
          Software Engineering
        </option>
        <option value="Information Systems">
          Information Systems
        </option>
      </select>

      <button type="submit">Add Student</button>
    </form>
  );
}

export default StudentForm;
