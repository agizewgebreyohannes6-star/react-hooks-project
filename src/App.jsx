
import { useState, useEffect, useCallback } from "react";

import { ThemeProvider, useTheme } from "./components/ThemeContext";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import Dashboard from "./components/Dashboard";

import "./App.css";

function StudentApp() {

  const { darkMode, toggleTheme } = useTheme();

  // useState: Load saved students
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem("students");
      return savedStudents ? JSON.parse(savedStudents) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");

  // useEffect: Save students to LocalStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // useCallback: Add student
  const addStudent = useCallback((newStudent) => {
    setStudents((previousStudents) => [
      ...previousStudents,
      newStudent
    ]);
  }, []);

  // useCallback: Delete student
  const deleteStudent = useCallback((id) => {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id)
    );
  }, []);

  return (
    <div className={darkMode ? "app dark" : "app"}>

      <header className="navbar">
        <h1>Student Management System</h1>

        <button onClick={toggleTheme}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <main className="container">

        <Dashboard totalStudents={students.length} />

        <StudentForm onAddStudent={addStudent} />

        <div className="search-box">
          <input
            type="text"
            placeholder="Search student by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <StudentList
          students={students}
          onDeleteStudent={deleteStudent}
          search={search}
        />

      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <StudentApp />
    </ThemeProvider>
  );
}

export default App;



