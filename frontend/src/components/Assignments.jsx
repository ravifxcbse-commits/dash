import React, { useState, useMemo } from "react";
import { Search, Filter, FileText, Calendar, AlertCircle, CheckCircle } from "lucide-react";

const Assignments = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("due");

  const assignments = [
    { 
      id: 1, 
      title: "React Components Project", 
      course: "Web Development",
      due: "2025-10-15", 
      status: "Pending",
      priority: "High",
      description: "Build a complete React application using functional components and hooks"
    },
    { 
      id: 2, 
      title: "Sorting Algorithms Implementation", 
      course: "Data Structures",
      due: "2025-10-12", 
      status: "Submitted",
      priority: "Medium",
      description: "Implement and analyze various sorting algorithms"
    },
    { 
      id: 3, 
      title: "OS Process Scheduling", 
      course: "Operating Systems",
      due: "2025-10-20", 
      status: "Pending",
      priority: "High",
      description: "Simulate different CPU scheduling algorithms"
    },
    { 
      id: 4, 
      title: "Machine Learning Model", 
      course: "Artificial Intelligence",
      due: "2025-10-25", 
      status: "Pending",
      priority: "Medium",
      description: "Train and evaluate a classification model"
    }
  ];

  const filteredAndSortedAssignments = useMemo(() => {
    let filtered = assignments.filter(assignment => {
      const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           assignment.course.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === "all" || assignment.status.toLowerCase() === filterStatus;
      return matchesSearch && matchesStatus;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "due") return new Date(a.due) - new Date(b.due);
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "course") return a.course.localeCompare(b.course);
      return 0;
    });
  }, [searchTerm, filterStatus, sortBy]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getDaysRemaining = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="assignments">
      <div className="list-controls">
        <div className="search-filter">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search assignments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-group">
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="submitted">Submitted</option>
            </select>
            
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="due">Sort by Due Date</option>
              <option value="title">Sort by Title</option>
              <option value="course">Sort by Course</option>
            </select>
          </div>
        </div>
      </div>

      <div className="assignments-grid">
        {filteredAndSortedAssignments.map((assignment) => {
          const daysRemaining = getDaysRemaining(assignment.due);
          const isOverdue = daysRemaining < 0;
          const isUrgent = daysRemaining <= 2 && daysRemaining >= 0;
          
          return (
            <div key={assignment.id} className={`assignment-card ${assignment.status.toLowerCase()}`}>
              <div className="assignment-header">
                <div className="assignment-icon">
                  <FileText size={24} />
                </div>
                <div className="assignment-badges">
                  <span className={`status-badge ${assignment.status.toLowerCase()}`}>
                    {assignment.status === "Submitted" ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                    {assignment.status}
                  </span>
                  <span className={`priority-badge ${assignment.priority.toLowerCase()}`}>
                    {assignment.priority}
                  </span>
                </div>
              </div>
              
              <div className="assignment-content">
                <h3 className="assignment-title">{assignment.title}</h3>
                <p className="assignment-course">{assignment.course}</p>
                <p className="assignment-description">{assignment.description}</p>
                
                <div className="assignment-meta">
                  <div className="due-date">
                    <Calendar size={16} />
                    <span>Due: {formatDate(assignment.due)}</span>
                  </div>
                  
                  {assignment.status === "Pending" && (
                    <div className={`time-remaining ${isOverdue ? 'overdue' : isUrgent ? 'urgent' : ''}`}>
                      {isOverdue 
                        ? `Overdue by ${Math.abs(daysRemaining)} day(s)`
                        : `${daysRemaining} day(s) remaining`
                      }
                    </div>
                  )}
                </div>
              </div>
              
              <div className="assignment-actions">
                {assignment.status === "Pending" ? (
                  <>
                    <button className="btn-primary">Start Assignment</button>
                    <button className="btn-secondary">View Details</button>
                  </>
                ) : (
                  <>
                    <button className="btn-secondary">View Submission</button>
                    <button className="btn-secondary">Download</button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Assignments;