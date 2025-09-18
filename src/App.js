function App() {
  const students = ["Niharika", "Emma", "Sophia", "Michael", "Olivia"];

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h1>Student List</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {students.map((student, index) => (
          <li key={index} style={{ padding: '5px 0' }}>
            {student}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
