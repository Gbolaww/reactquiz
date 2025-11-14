import React from "react";
import "./App.css";

function App() {
  // Array of employees
  const employees = [
    { id: 1, name: "Alice Johnson", department: "Engineering" },
    { id: 2, name: "Bob Smith", department: "Marketing" },
    { id: 3, name: "Charlie Brown", department: "Finance" },
    { id: 4, name: "Diana Prince", department: "Human Resources" },
    { id: 5, name: "Ethan Hunt", department: "Operations" },
  ];

  return (
    <div className="App">
      <h1>👩‍💼 Employee Directory</h1>
      <ul>
        {employees.map((emp) => (
          <li key={emp.id}>
            <strong>{emp.name}</strong> — {emp.department}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
