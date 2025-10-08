import React from "react";
import { BookOpen, FileText, Bell, TrendingUp } from "lucide-react";

const Dashboard = () => {
  const summaryCards = [
    {
      title: "Active Classes",
      count: 5,
      icon: BookOpen,
      color: "blue",
      trend: "+2 this semester"
    },
    {
      title: "Pending Assignments", 
      count: 2,
      icon: FileText,
      color: "orange",
      trend: "Due this week"
    },
    {
      title: "New Announcements",
      count: 3,
      icon: Bell,
      color: "green",
      trend: "Today"
    },
    {
      title: "Overall Progress",
      count: "87%",
      icon: TrendingUp,
      color: "purple",
      trend: "+5% from last month"
    }
  ];

  const recentActivity = [
    { activity: "Assignment submitted: React Components", time: "2 hours ago" },
    { activity: "New announcement in Web Development", time: "4 hours ago" },
    { activity: "Joined AI class session", time: "1 day ago" },
    { activity: "Message from Prof. Johnson", time: "2 days ago" }
  ];

  return (
    <div className="dashboard">
      <div className="summary-grid">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className={`summary-card ${card.color}`}>
              <div className="card-icon">
                <Icon size={32} />
              </div>
              <div className="card-content">
                <h3 className="card-count">{card.count}</h3>
                <p className="card-title">{card.title}</p>
                <span className="card-trend">{card.trend}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-sections">
        <div className="recent-activity">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            {recentActivity.map((item, index) => (
              <div key={index} className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p className="activity-text">{item.activity}</p>
                  <span className="activity-time">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="actions-grid">
            <button className="action-btn">Join Live Class</button>
            <button className="action-btn">Submit Assignment</button>
            <button className="action-btn">View Schedule</button>
            <button className="action-btn">Check Messages</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;