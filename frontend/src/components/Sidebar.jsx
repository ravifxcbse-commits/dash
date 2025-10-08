import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  Calendar, 
  Bell, 
  MessageSquare, 
  User 
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/classes", label: "Classes", icon: BookOpen },
    { path: "/assignments", label: "Assignments", icon: FileText },
    { path: "/schedule", label: "Schedule", icon: Calendar },
    { path: "/announcements", label: "Announcements", icon: Bell },
    { path: "/messages", label: "Messages", icon: MessageSquare },
    { path: "/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="logo">VClass</h2>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
                          (location.pathname === "/" && item.path === "/dashboard");
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? "active" : ""}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;