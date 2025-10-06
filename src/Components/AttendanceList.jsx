import React from 'react';
import StudentCard from './StudentCard';
import './AttendanceList.css';

const AttendanceList = ({ students }) => {
  // Function to get custom message based on attendance
  const getCustomMessage = (attendance) => {
    if (attendance < 50) {
      return (
        <div className="warning-message">
          🚨 Immediate action required! Contact parents.
        </div>
      );
    } else if (attendance > 90) {
      return (
        <div className="excellent-message">
          🎉 Eligible for academic excellence award!
        </div>
      );
    }
    return null;
  };

  return (
    <div className="attendance-list">
      <div className="list-header">
        <h2>Student Attendance Records</h2>
        <div className="legend">
          <div className="legend-item">
            <span className="color-dot excellent"></span>
            <span>Excellent (≥90%)</span>
          </div>
          <div className="legend-item">
            <span className="color-dot good"></span>
            <span>Good (75-89%)</span>
          </div>
          <div className="legend-item">
            <span className="color-dot warning"></span>
            <span>Warning (50-74%)</span>
          </div>
          <div className="legend-item">
            <span className="color-dot critical"></span>
            <span>Critical (50%)</span>
          </div>
        </div>
      </div>

      <div className="students-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            rollNo={student.rollNo}
            attendance={student.attendance}
            totalClasses={student.totalClasses}
            attendedClasses={student.attendedClasses}
          >
            {getCustomMessage(student.attendance)}
          </StudentCard>
        ))}
      </div>
    </div>
  );
};

export default AttendanceList;