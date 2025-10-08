import React, { useState, useMemo } from "react";
import { Search, Send, Paperclip, MoreVertical, User } from "lucide-react";

const Messages = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [newMessage, setNewMessage] = useState("");

  const messages = [
    { 
      id: 1,
      from: "Prof. Johnson", 
      avatar: "PJ",
      text: "Submit your Data Structures assignment by Friday. Make sure to include proper documentation.",
      time: "2 hours ago",
      unread: true,
      course: "Data Structures",
      isTeacher: true
    },
    { 
      id: 2,
      from: "Dr. Smith", 
      avatar: "DS",
      text: "Next class will cover React Hooks in detail. Please review the pre-reading materials I shared.",
      time: "4 hours ago",
      unread: true,
      course: "Web Development",
      isTeacher: true
    },
    { 
      id: 3,
      from: "Alex Kumar", 
      avatar: "AK",
      text: "Can you share the OS notes from today's lecture? I missed the class due to illness.",
      time: "1 day ago",
      unread: false,
      course: "Study Group",
      isTeacher: false
    },
    { 
      id: 4,
      from: "Dr. Rao", 
      avatar: "DR",
      text: "Great work on your AI project proposal. Let's schedule a meeting to discuss the implementation details.",
      time: "2 days ago",
      unread: false,
      course: "Artificial Intelligence",
      isTeacher: true
    },
    { 
      id: 5,
      from: "Sarah Patel", 
      avatar: "SP",
      text: "Are you available for group study session tomorrow evening? We can cover the algorithms chapter.",
      time: "3 days ago",
      unread: false,
      course: "Study Group",
      isTeacher: false
    }
  ];

  const filteredMessages = useMemo(() => {
    return messages.filter(message =>
      message.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.course.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Mock sending message
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  return (
    <div className="messages">
      <div className="messages-layout">
        <div className="messages-sidebar">
          <div className="messages-header">
            <h3>Messages</h3>
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search messages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="messages-list">
            {filteredMessages.map((message) => (
              <div 
                key={message.id} 
                className={`message-item ${message.unread ? 'unread' : ''} ${selectedMessage?.id === message.id ? 'selected' : ''}`}
                onClick={() => setSelectedMessage(message)}
              >
                <div className="message-avatar">
                  <div className={`avatar ${message.isTeacher ? 'teacher' : 'student'}`}>
                    {message.avatar}
                  </div>
                  {message.unread && <div className="unread-dot"></div>}
                </div>
                
                <div className="message-preview">
                  <div className="message-header">
                    <span className="sender-name">{message.from}</span>
                    <span className="message-time">{message.time}</span>
                  </div>
                  <p className="message-text">{message.text}</p>
                  <span className="message-course">{message.course}</span>
                </div>
                
                <div className="message-options">
                  <MoreVertical size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="message-content">
          {selectedMessage ? (
            <div className="chat-view">
              <div className="chat-header">
                <div className="chat-contact">
                  <div className={`avatar large ${selectedMessage.isTeacher ? 'teacher' : 'student'}`}>
                    {selectedMessage.avatar}
                  </div>
                  <div className="contact-info">
                    <h4>{selectedMessage.from}</h4>
                    <span className="contact-course">{selectedMessage.course}</span>
                  </div>
                </div>
                <div className="chat-actions">
                  <button className="btn-secondary small">Call</button>
                  <button className="btn-secondary small">Info</button>
                </div>
              </div>
              
              <div className="chat-messages">
                <div className="message-bubble received">
                  <div className="bubble-content">
                    <p>{selectedMessage.text}</p>
                    <span className="bubble-time">{selectedMessage.time}</span>
                  </div>
                </div>
                
                {/* Mock conversation */}
                <div className="message-bubble sent">
                  <div className="bubble-content">
                    <p>Thank you for the information. I'll make sure to submit it on time.</p>
                    <span className="bubble-time">1 hour ago</span>
                  </div>
                </div>
              </div>
              
              <div className="chat-input">
                <div className="input-container">
                  <button className="attachment-btn">
                    <Paperclip size={20} />
                  </button>
                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button 
                    className="send-btn"
                    onClick={handleSendMessage}
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="no-message-selected">
              <User size={64} />
              <h3>Select a message to start chatting</h3>
              <p>Choose from your existing conversations or start a new one.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;