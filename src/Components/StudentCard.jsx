import React from 'react';
import './StudentCard.css';

const StudentCard = ({ name, rollNo, attendance, totalClasses, attendedClasses, children }) => {
  // Determine attendance status and styles
  const getAttendanceStatus = () => {
    if (attendance >= 90) return 'excellent';
    if (attendance >= 75) return 'good';
    if (attendance >= 50) return 'warning';
    return 'critical';
  };

  const status = getAttendanceStatus();
  
  // Get status-specific styles and messages
  const getStatusInfo = () => {
    switch (status) {
      case 'excellent':
        return {
          style: { color: '#27ae60', fontWeight: 'bold' },
          badge: '⭐ Excellent Student',
          bgColor: '#d5f4e6'
        };
      case 'good':
        return {
          style: { color: '#2ecc71' },
          badge: null,
          bgColor: '#e8f6f3'
        };
      case 'warning':
        return {
          style: { color: '#f39c12' },
          badge: '⚠️ Needs Improvement',
          bgColor: '#fef9e7'
        };
      case 'critical':
        return {
          style: { color: '#e74c3c', fontWeight: 'bold' },
          badge: '🚨 Warning: Low Attendance',
          bgColor: '#fdedec'
        };
      default:
        return {
          style: { color: '#7f8c8d' },
          badge: null,
          bgColor: '#f8f9fa'
        };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <div className="student-card" style={{ backgroundColor: statusInfo.bgColor }}>
      {/* Student Basic Info */}
      <div className="student-header">
        <h3 className="student-name">{name}</h3>
        <span className="roll-number">Roll No: {rollNo}</span>
      </div>

      {/* Attendance Percentage with conditional styling */}
      <div className="attendance-display">
        <div className="attendance-percentage" style={statusInfo.style}>
          {attendance}%
        </div>
        <div className="classes-info">
          Classes: {attendedClasses}/{totalClasses}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-container">
        <div 
          className="progress-bar"
          style={{ 
            width: `${attendance}%`,
            backgroundColor: statusInfo.style.color
          }}
        ></div>
      </div>

      {/* Conditional Badges */}
      {statusInfo.badge && (
        <div className="attendance-badge" style={{ color: statusInfo.style.color }}>
          {statusInfo.badge}
        </div>
      )}

      {/* Additional Status Info */}
      <div className="status-info">
        <div className="status-text">
          Status: <span style={{ color: statusInfo.style.color }}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
        {attendance < 75 && (
          <div className="required-attendance">
            Required for 75%: {Math.ceil(0.75 * totalClasses) - attendedClasses} more classes
          </div>
        )}
      </div>

      {/* Children prop for custom messages */}
      {children && (
        <div className="custom-message">
          {children}
        </div>
      )}
    </div>
  );
};

export default StudentCard;