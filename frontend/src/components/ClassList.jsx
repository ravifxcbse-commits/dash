import React, { useState, useMemo } from "react";
import { Search, Filter, BookOpen, User, Clock } from "lucide-react";

const ClassList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const classes = [
    { 
      id: 1, 
      name: "Web Development", 
      instructor: "Dr. Smith",
      students: 45,
      schedule: "Mon, Wed 10:00 AM",
      progress: 75,
      status: "Active"
    },
    { 
      id: 2, 
      name: "Data Structures", 
      instructor: "Prof. Johnson",
      students: 38,
      schedule: "Tue, Thu 9:00 AM", 
      progress: 62,
      status: "Active"
    },
    { 
      id: 3, 
      name: "Operating Systems", 
      instructor: "Dr. Gupta",
      students: 42,
      schedule: "Wed, Fri 2:00 PM",
      progress: 45,
      status: "Active" 
    },
    { 
      id: 4, 
      name: "Artificial Intelligence", 
      instructor: "Dr. Rao",
      students: 35,
      schedule: "Mon, Thu 11:00 AM",
      progress: 30,
      status: "Active"
    }
  ];

  const filteredAndSortedClasses = useMemo(() => {
    let filtered = classes.filter(cls =>
      cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filtered.sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "instructor") return a.instructor.localeCompare(b.instructor);
      if (sortBy === "progress") return b.progress - a.progress;
      return 0;
    });
  }, [searchTerm, sortBy]);

  return (
    <div className="class-list">
      <div className="list-controls">
        <div className="search-filter">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search classes or instructors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="sort-box">
            <Filter size={20} />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="instructor">Sort by Instructor</option>
              <option value="progress">Sort by Progress</option>
            </select>
          </div>
        </div>
      </div>

      <div className="classes-grid">
        {filteredAndSortedClasses.map((cls) => (
          <div key={cls.id} className="class-card">
            <div className="class-header">
              <div className="class-icon">
                <BookOpen size={24} />
              </div>
              <span className={`status-badge ${cls.status.toLowerCase()}`}>
                {cls.status}
              </span>
            </div>
            
            <div className="class-info">
              <h3 className="class-name">{cls.name}</h3>
              <div className="class-meta">
                <div className="meta-item">
                  <User size={16} />
                  <span>{cls.instructor}</span>
                </div>
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{cls.schedule}</span>
                </div>
              </div>
              
              <div className="progress-section">
                <div className="progress-label">
                  <span>Progress</span>
                  <span>{cls.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{width: `${cls.progress}%`}}
                  ></div>
                </div>
              </div>
              
              <div className="class-stats">
                <span className="student-count">{cls.students} students</span>
              </div>
            </div>
            
            <div className="class-actions">
              <button className="btn-primary">Join Class</button>
              <button className="btn-secondary">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassList;