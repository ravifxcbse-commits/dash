import React, { useState } from "react";
import { Calendar, Clock, MapPin, Video } from "lucide-react";

const Schedule = () => {
  const [currentWeek, setCurrentWeek] = useState(0);

  const schedule = [
    { 
      day: "Monday", 
      classes: [
        {
          name: "Web Development", 
          time: "10:00 AM - 11:30 AM", 
          instructor: "Dr. Smith",
          room: "Lab 201",
          type: "Lecture"
        },
        {
          name: "AI Project Discussion", 
          time: "2:00 PM - 3:00 PM", 
          instructor: "Dr. Rao",
          room: "Online",
          type: "Discussion"
        }
      ]
    },
    { 
      day: "Tuesday", 
      classes: [
        {
          name: "Data Structures", 
          time: "9:00 AM - 10:30 AM", 
          instructor: "Prof. Johnson",
          room: "Room 305",
          type: "Lecture"
        }
      ]
    },
    { 
      day: "Wednesday", 
      classes: [
        {
          name: "Web Development Lab", 
          time: "10:00 AM - 12:00 PM", 
          instructor: "Dr. Smith",
          room: "Lab 201",
          type: "Lab"
        },
        {
          name: "Artificial Intelligence", 
          time: "11:00 AM - 12:30 PM", 
          instructor: "Dr. Rao",
          room: "Room 402",
          type: "Lecture"
        }
      ]
    },
    { 
      day: "Thursday", 
      classes: [
        {
          name: "Operating Systems", 
          time: "2:00 PM - 3:30 PM", 
          instructor: "Dr. Gupta",
          room: "Room 301",
          type: "Lecture"
        },
        {
          name: "DS Lab", 
          time: "3:45 PM - 5:15 PM", 
          instructor: "Prof. Johnson",
          room: "Lab 103",
          type: "Lab"
        }
      ]
    },
    { 
      day: "Friday", 
      classes: [
        {
          name: "Project Lab", 
          time: "3:00 PM - 5:00 PM", 
          instructor: "Multiple",
          room: "Lab 205",
          type: "Lab"
        }
      ]
    }
  ];

  const getClassTypeIcon = (type) => {
    switch (type) {
      case "Lab": return <Video size={16} />;
      case "Discussion": return <Video size={16} />;
      default: return <Calendar size={16} />;
    }
  };

  const getClassTypeColor = (type) => {
    switch (type) {
      case "Lab": return "lab";
      case "Discussion": return "discussion";
      default: return "lecture";
    }
  };

  const getCurrentDay = () => {
    const today = new Date().getDay();
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return days[today];
  };

  return (
    <div className="schedule">
      <div className="schedule-header">
        <div className="week-navigation">
          <button 
            onClick={() => setCurrentWeek(currentWeek - 1)}
            className="week-nav-btn"
          >
            ← Previous Week
          </button>
          <h3>Current Week</h3>
          <button 
            onClick={() => setCurrentWeek(currentWeek + 1)}
            className="week-nav-btn"
          >
            Next Week →
          </button>
        </div>
      </div>

      <div className="schedule-grid">
        {schedule.map((daySchedule, index) => {
          const isToday = daySchedule.day === getCurrentDay();
          
          return (
            <div key={index} className={`day-column ${isToday ? 'current-day' : ''}`}>
              <div className="day-header">
                <h4 className="day-name">{daySchedule.day}</h4>
                {isToday && <span className="today-indicator">Today</span>}
              </div>
              
              <div className="day-classes">
                {daySchedule.classes.length > 0 ? (
                  daySchedule.classes.map((cls, classIndex) => (
                    <div 
                      key={classIndex} 
                      className={`class-item ${getClassTypeColor(cls.type)}`}
                    >
                      <div className="class-time">
                        <Clock size={14} />
                        <span>{cls.time}</span>
                      </div>
                      
                      <div className="class-info">
                        <h5 className="class-name">{cls.name}</h5>
                        <p className="class-instructor">{cls.instructor}</p>
                        
                        <div className="class-details">
                          <div className="class-location">
                            <MapPin size={14} />
                            <span>{cls.room}</span>
                          </div>
                          <div className="class-type">
                            {getClassTypeIcon(cls.type)}
                            <span>{cls.type}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="class-actions">
                        {cls.room === "Online" || cls.type === "Discussion" ? (
                          <button className="btn-primary small">Join Online</button>
                        ) : (
                          <button className="btn-secondary small">View Details</button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-classes">
                    <p>No classes scheduled</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="schedule-legend">
        <div className="legend-item">
          <div className="legend-color lecture"></div>
          <span>Lecture</span>
        </div>
        <div className="legend-item">
          <div className="legend-color lab"></div>
          <span>Lab</span>
        </div>
        <div className="legend-item">
          <div className="legend-color discussion"></div>
          <span>Discussion</span>
        </div>
      </div>
    </div>
  );
};

export default Schedule;