import React, { useState } from "react";
import { User, Mail, BookOpen, Calendar, Edit3, Save, X } from "lucide-react";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Ravi Kumar",
    id: "S2025CSE045", 
    email: "ravi.student@example.com",
    course: "B.Tech Computer Science",
    year: "3rd Year",
    semester: "6th Semester",
    phone: "+91 98765 43210",
    address: "123 Student Hostel, University Campus",
    dateOfBirth: "2003-05-15",
    mentor: "Dr. Sharma"
  });

  const [editedProfile, setEditedProfile] = useState({ ...profile });

  const academicStats = {
    totalCredits: 156,
    completedCredits: 132,
    currentGPA: 8.7,
    coursesEnrolled: 5,
    assignmentsCompleted: 28,
    classAttendance: 92
  };

  const achievements = [
    { title: "Dean's List", description: "Academic Excellence - Spring 2024", date: "May 2024" },
    { title: "Best Project Award", description: "Web Development Course", date: "December 2023" },
    { title: "Coding Competition Winner", description: "Inter-College Programming Contest", date: "October 2023" }
  ];

  const handleEdit = () => {
    setIsEditing(true);
    setEditedProfile({ ...profile });
  };

  const handleSave = () => {
    setProfile({ ...editedProfile });
    setIsEditing(false);
    // Mock API call
    console.log("Profile updated:", editedProfile);
  };

  const handleCancel = () => {
    setEditedProfile({ ...profile });
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="profile">
      <div className="profile-layout">
        <div className="profile-main">
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                <User size={64} />
              </div>
              <div className="profile-info">
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="edit-input name-input"
                  />
                ) : (
                  <h2>{profile.name}</h2>
                )}
                <p className="student-id">{profile.id}</p>
                <p className="course-info">{profile.course} - {profile.year}</p>
              </div>
              <div className="profile-actions">
                {isEditing ? (
                  <div className="edit-actions">
                    <button onClick={handleSave} className="btn-primary small">
                      <Save size={16} />
                      Save
                    </button>
                    <button onClick={handleCancel} className="btn-secondary small">
                      <X size={16} />
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button onClick={handleEdit} className="btn-secondary">
                    <Edit3 size={16} />
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
            
            <div className="profile-details">
              <div className="details-grid">
                <div className="detail-item">
                  <Mail size={20} />
                  <div className="detail-content">
                    <label>Email</label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editedProfile.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="edit-input"
                      />
                    ) : (
                      <span>{profile.email}</span>
                    )}
                  </div>
                </div>
                
                <div className="detail-item">
                  <BookOpen size={20} />
                  <div className="detail-content">
                    <label>Current Semester</label>
                    <span>{profile.semester}</span>
                  </div>
                </div>
                
                <div className="detail-item">
                  <Calendar size={20} />
                  <div className="detail-content">
                    <label>Date of Birth</label>
                    {isEditing ? (
                      <input
                        type="date"
                        value={editedProfile.dateOfBirth}
                        onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                        className="edit-input"
                      />
                    ) : (
                      <span>{new Date(profile.dateOfBirth).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
                
                <div className="detail-item">
                  <User size={20} />
                  <div className="detail-content">
                    <label>Academic Mentor</label>
                    <span>{profile.mentor}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="achievements-section">
            <h3>Achievements & Awards</h3>
            <div className="achievements-list">
              {achievements.map((achievement, index) => (
                <div key={index} className="achievement-item">
                  <div className="achievement-content">
                    <h4>{achievement.title}</h4>
                    <p>{achievement.description}</p>
                    <span className="achievement-date">{achievement.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="profile-sidebar">
          <div className="academic-stats">
            <h3>Academic Overview</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-value">{academicStats.currentGPA}</div>
                <div className="stat-label">Current GPA</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{academicStats.classAttendance}%</div>
                <div className="stat-label">Attendance</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{academicStats.coursesEnrolled}</div>
                <div className="stat-label">Active Courses</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{academicStats.assignmentsCompleted}</div>
                <div className="stat-label">Assignments Done</div>
              </div>
            </div>
            
            <div className="progress-section">
              <div className="progress-item">
                <div className="progress-label">
                  <span>Credits Completed</span>
                  <span>{academicStats.completedCredits}/{academicStats.totalCredits}</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{width: `${(academicStats.completedCredits / academicStats.totalCredits) * 100}%`}}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;