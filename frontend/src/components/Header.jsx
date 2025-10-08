import React from "react";
import { useLocation } from "react-router-dom";
import { Search, User } from "lucide-react";

const Header = () => {
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    switch (path) {
      case "/":
      case "/dashboard":
        return "Dashboard";
      case "/classes":
        return "My Classes";
      case "/assignments":
        return "Assignments";
      case "/schedule":
        return "Schedule";
      case "/announcements":
        return "Announcements";
      case "/messages":
        return "Messages";
      case "/profile":
        return "Profile";
      default:
        return "Virtual Classroom";
    }
  };

  return (
    <div className="header">
      <div className="header-left">
        <h1 className="page-title">{getPageTitle()}</h1>
      </div>
      <div className="header-right">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="search-input"
          />
        </div>
        <div className="profile-icon">
          <User size={24} />
        </div>
      </div>
    </div>
  );
};

export default Header;