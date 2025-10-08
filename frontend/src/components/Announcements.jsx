import React, { useState, useMemo } from "react";
import { Search, Bell, Calendar, Pin, BookOpen } from "lucide-react";

const Announcements = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const announcements = [
    { 
      id: 1, 
      title: "Midterm Exam Schedule Released", 
      date: "2025-10-10",
      time: "09:30 AM",
      category: "Exam",
      course: "All Courses",
      content: "The midterm examination schedule has been published. Please check your individual timetables for specific dates and timings.",
      priority: "High",
      isPinned: true,
      author: "Academic Office"
    },
    { 
      id: 2, 
      title: "Assignment 3 Deadline Extended", 
      date: "2025-10-07",
      time: "02:15 PM", 
      category: "Assignment",
      course: "Web Development",
      content: "Due to technical difficulties with the submission portal, the deadline for Assignment 3 has been extended by 48 hours.",
      priority: "Medium",
      isPinned: false,
      author: "Dr. Smith"
    },
    { 
      id: 3, 
      title: "Hackathon Registration Now Open", 
      date: "2025-10-05",
      time: "11:00 AM",
      category: "Event", 
      course: "Computer Science",
      content: "Annual Inter-College Hackathon registration is now open. Theme: 'AI for Social Good'. Prizes worth $10,000!",
      priority: "High",
      isPinned: true,
      author: "Student Activities"
    },
    { 
      id: 4, 
      title: "Library Hours Extended During Exam Week", 
      date: "2025-10-03",
      time: "04:30 PM",
      category: "General",
      course: "All Courses", 
      content: "The library will remain open 24/7 during the examination week to support students with their preparation.",
      priority: "Low",
      isPinned: false,
      author: "Library Administration"
    },
    { 
      id: 5, 
      title: "Guest Lecture: Industry Trends in AI", 
      date: "2025-10-02",
      time: "01:00 PM",
      category: "Event",
      course: "Artificial Intelligence",
      content: "Join us for an exclusive guest lecture by Dr. Sarah Chen, Chief AI Officer at TechCorp, on emerging trends in artificial intelligence.",
      priority: "Medium",
      isPinned: false,
      author: "Dr. Rao"
    }
  ];

  const filteredAnnouncements = useMemo(() => {
    return announcements.filter(announcement => {
      const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           announcement.course.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === "all" || announcement.category.toLowerCase() === filterCategory;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.date) - new Date(a.date);
    });
  }, [searchTerm, filterCategory]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case "high": return "high-priority";
      case "medium": return "medium-priority";
      default: return "low-priority";
    }
  };

  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case "exam": return <BookOpen size={16} />;
      case "event": return <Calendar size={16} />;
      default: return <Bell size={16} />;
    }
  };

  return (
    <div className="announcements">
      <div className="list-controls">
        <div className="search-filter">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search announcements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
            className="category-filter"
          >
            <option value="all">All Categories</option>
            <option value="exam">Exams</option>
            <option value="assignment">Assignments</option>
            <option value="event">Events</option>
            <option value="general">General</option>
          </select>
        </div>
      </div>

      <div className="announcements-list">
        {filteredAnnouncements.map((announcement) => (
          <div key={announcement.id} className="announcement-card">
            {announcement.isPinned && (
              <div className="pinned-indicator">
                <Pin size={16} />
                <span>Pinned</span>
              </div>
            )}
            
            <div className="announcement-header">
              <div className="announcement-meta">
                <div className="category-badge">
                  {getCategoryIcon(announcement.category)}
                  <span>{announcement.category}</span>
                </div>
                <div className={`priority-indicator ${getPriorityColor(announcement.priority)}`}>
                  {announcement.priority}
                </div>
              </div>
              
              <div className="announcement-date">
                <Calendar size={14} />
                <span>{formatDate(announcement.date)} at {announcement.time}</span>
              </div>
            </div>
            
            <div className="announcement-content">
              <h3 className="announcement-title">{announcement.title}</h3>
              <p className="announcement-course">{announcement.course}</p>
              <p className="announcement-text">{announcement.content}</p>
              
              <div className="announcement-footer">
                <div className="author-info">
                  <span className="author-label">Posted by:</span>
                  <span className="author-name">{announcement.author}</span>
                </div>
                
                <div className="announcement-actions">
                  <button className="btn-secondary small">Mark as Read</button>
                  <button className="btn-secondary small">Share</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Announcements;