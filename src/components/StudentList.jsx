
import { useMemo, useCallback } from "react";

function StudentList({ students, onDeleteStudent, search }) {

  // useMemo: Filter students efficiently
  const filteredStudents = useMemo(() => {
    return students.filter((student) =>
      student.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [students, search]);

  // useCallback: Memorize delete function
  const handleDelete = useCallback((id) => {
    onDeleteStudent(id);
  }, [onDeleteStudent]);

  return (
    <div className="student-list">
      <h2>Student Records</h2>

      {filteredStudents.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.department}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentList;
