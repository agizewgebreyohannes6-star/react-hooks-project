
function Dashboard({ totalStudents }) {
  return (
    <div className="dashboard">
      <div className="stat-card">
        <h3>Total Students</h3>
        <h1>{totalStudents}</h1>
      </div>

      <div className="stat-card">
        <h3>System Status</h3>
        <h1>Active</h1>
      </div>
    </div>
  );
}

export default Dashboard;
