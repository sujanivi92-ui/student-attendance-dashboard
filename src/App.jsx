import React from 'react';
import AttendanceList from './components/AttendanceList';
import './App.css';

const App = () => {
  // Sample students data
  const students = [
    {
      id: 1,
      name: 'Aarav Sharma',
      rollNo: '2024001',
      attendance: 92,
      totalClasses: 50,
      attendedClasses: 46
    },
    {
      id: 2,
      name: 'Priya Patel',
      rollNo: '2024002',
      attendance: 45,
      totalClasses: 50,
      attendedClasses: 23
    },
    {
      id: 3,
      name: 'Rohan Kumar',
      rollNo: '2024003',
      attendance: 78,
      totalClasses: 50,
      attendedClasses: 39
    },
    {
      id: 4,
      name: 'Sneha Gupta',
      rollNo: '2024004',
      attendance: 35,
      totalClasses: 50,
      attendedClasses: 18
    },
    {
      id: 5,
      name: 'Vikram Singh',
      rollNo: '2024005',
      attendance: 95,
      totalClasses: 50,
      attendedClasses: 48
    },
    {
      id: 6,
      name: 'Ananya Reddy',
      rollNo: '2024006',
      attendance: 82,
      totalClasses: 50,
      attendedClasses: 41
    },
    {
      id: 7,
      name: 'Karan Malhotra',
      rollNo: '2024007',
      attendance: 28,
      totalClasses: 50,
      attendedClasses: 14
    },
    {
      id: 8,
      name: 'Neha Joshi',
      rollNo: '2024008',
      attendance: 88,
      totalClasses: 50,
      attendedClasses: 44
    }
  ];

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Student Attendance Dashboard</h1>
          <p>Monitor and manage student attendance records</p>
        </div>
        <div className="stats-overview">
          <div className="stat-card">
            <h3>Total Students</h3>
            <span className="stat-number">{students.length}</span>
          </div>
          <div className="stat-card">
            <h3>Average Attendance</h3>
            <span className="stat-number">
              {Math.round(students.reduce((acc, student) => acc + student.attendance, 0) / students.length)}%
            </span>
          </div>
        </div>
      </header>
      
      <main className="app-main">
        <AttendanceList students={students} />
      </main>
    </div>
  );
};

export default App;