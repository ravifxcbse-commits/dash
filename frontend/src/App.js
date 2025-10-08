import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import ClassList from "./components/ClassList";
import Assignments from "./components/Assignments";
import Schedule from "./components/Schedule";
import Announcements from "./components/Announcements";
import Messages from "./components/Messages";
import Profile from "./components/Profile";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <div className="app-layout">
          <Sidebar />
          <div className="main-content">
            <Header />
            <div className="content-area">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/classes" element={<ClassList />} />
                <Route path="/assignments" element={<Assignments />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/announcements" element={<Announcements />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </div>
          </div>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;