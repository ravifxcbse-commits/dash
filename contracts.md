# Virtual Classroom Dashboard - API Contracts & Integration Plan

## 1. API Contracts

### Authentication & Users
```
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/profile
PUT /api/auth/profile
```

### Classes
```
GET /api/classes - Get all enrolled classes
GET /api/classes/:id - Get specific class details
POST /api/classes - Create/enroll in class
PUT /api/classes/:id - Update class info
DELETE /api/classes/:id - Leave class
```

### Assignments
```
GET /api/assignments - Get all assignments (with filters)
GET /api/assignments/:id - Get specific assignment
POST /api/assignments - Submit assignment
PUT /api/assignments/:id - Update assignment status
DELETE /api/assignments/:id - Delete assignment
```

### Schedule
```
GET /api/schedule - Get weekly schedule
GET /api/schedule/week/:weekOffset - Get specific week
POST /api/schedule - Add class to schedule
PUT /api/schedule/:id - Update scheduled class
DELETE /api/schedule/:id - Remove from schedule
```

### Announcements
```
GET /api/announcements - Get all announcements (with filters)
GET /api/announcements/:id - Get specific announcement
POST /api/announcements - Create announcement (teachers only)
PUT /api/announcements/:id - Update announcement
DELETE /api/announcements/:id - Delete announcement
POST /api/announcements/:id/read - Mark as read
```

### Messages
```
GET /api/messages - Get message threads
GET /api/messages/thread/:threadId - Get conversation
POST /api/messages - Send new message
PUT /api/messages/:id/read - Mark message as read
DELETE /api/messages/:id - Delete message
```

### Dashboard Stats
```
GET /api/dashboard/stats - Get summary statistics
GET /api/dashboard/activity - Get recent activity
```

## 2. Mock Data Replacement Map

### Frontend Mock Files to Replace:

#### Dashboard.jsx
- `summaryCards` → `/api/dashboard/stats`
- `recentActivity` → `/api/dashboard/activity`

#### ClassList.jsx
- `classes` array → `/api/classes`
- Search/filter logic → API query params

#### Assignments.jsx
- `assignments` array → `/api/assignments`
- Status updates → `PUT /api/assignments/:id`

#### Schedule.jsx
- `schedule` array → `/api/schedule`
- Week navigation → `/api/schedule/week/:weekOffset`

#### Announcements.jsx
- `announcements` array → `/api/announcements`
- Category filtering → API query params

#### Messages.jsx
- `messages` array → `/api/messages`
- Chat functionality → WebSocket for real-time

#### Profile.jsx
- `profile` object → `/api/auth/profile`
- `academicStats` → `/api/dashboard/stats/academic`
- `achievements` → `/api/profile/achievements`

## 3. Database Models

### User Schema
```javascript
{
  _id: ObjectId,
  studentId: String, // S2025CSE045
  name: String,
  email: String,
  password: String, // hashed
  course: String,
  year: String,
  semester: String,
  phone: String,
  dateOfBirth: Date,
  mentor: String,
  enrolledClasses: [ObjectId], // references to Class
  createdAt: Date,
  updatedAt: Date
}
```

### Class Schema
```javascript
{
  _id: ObjectId,
  name: String,
  instructor: String,
  students: Number,
  schedule: String, // "Mon, Wed 10:00 AM"
  room: String,
  type: String, // "Lecture", "Lab", "Discussion"
  status: String, // "Active", "Completed"
  enrolledStudents: [ObjectId], // references to User
  createdAt: Date
}
```

### Assignment Schema
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  course: ObjectId, // reference to Class
  dueDate: Date,
  priority: String, // "High", "Medium", "Low"
  submissions: [{
    student: ObjectId, // reference to User
    status: String, // "Pending", "Submitted"
    submittedAt: Date,
    fileUrl: String
  }],
  createdAt: Date
}
```

### Announcement Schema
```javascript
{
  _id: ObjectId,
  title: String,
  content: String,
  category: String, // "Exam", "Assignment", "Event", "General"
  course: String,
  priority: String, // "High", "Medium", "Low"
  isPinned: Boolean,
  author: String,
  readBy: [ObjectId], // references to User
  createdAt: Date
}
```

### Message Schema
```javascript
{
  _id: ObjectId,
  threadId: String, // to group conversations
  from: ObjectId, // reference to User
  to: ObjectId, // reference to User
  content: String,
  isRead: Boolean,
  course: String,
  createdAt: Date
}
```

### Schedule Schema
```javascript
{
  _id: ObjectId,
  day: String, // "Monday", "Tuesday", etc.
  classes: [{
    classId: ObjectId, // reference to Class
    time: String, // "10:00 AM - 11:30 AM"
    room: String,
    type: String
  }],
  weekOffset: Number, // 0 for current week, 1 for next week, etc.
  createdAt: Date
}
```

## 4. Frontend Integration Points

### State Management Updates:
1. Replace all mock arrays with API calls using useEffect
2. Add loading states for all data fetching
3. Implement error handling for failed API calls
4. Add form submission handlers for create/update operations

### Search & Filter Integration:
1. Convert client-side filtering to server-side API parameters
2. Debounce search inputs to minimize API calls
3. Implement pagination for large datasets

### Real-time Features:
1. WebSocket connection for messages
2. Notifications for new announcements
3. Live updates for assignment due dates

### Authentication Flow:
1. Add login/logout functionality
2. Protect routes with authentication middleware
3. Store user token in localStorage/cookies
4. Auto-redirect to login if unauthorized

## 5. Implementation Priority:

### Phase 1: Core Backend Setup
1. MongoDB models and connection
2. Basic CRUD endpoints for all entities
3. Authentication middleware

### Phase 2: Frontend Integration  
1. Replace mock data with API calls
2. Add loading states and error handling
3. Implement search and filtering

### Phase 3: Advanced Features
1. Real-time messaging
2. File upload for assignments
3. Email notifications
4. Advanced analytics

## 6. Environment Variables Needed:
- `JWT_SECRET` - for token signing
- `MONGO_URL` - already configured
- `DB_NAME` - already configured
- `PORT` - backend port (8001)

## 7. Dependencies to Install:
- `jsonwebtoken` - for JWT authentication
- `bcryptjs` - for password hashing
- `multer` - for file uploads
- `socket.io` - for real-time messaging (future)