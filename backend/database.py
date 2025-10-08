from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
import os
from datetime import datetime
from bson import ObjectId
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Get database connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

async def get_database() -> AsyncIOMotorDatabase:
    return db

# Initialize collections with sample data
async def init_sample_data():
    """Initialize the database with sample data for development"""
    
    # Clear existing data
    await db.users.delete_many({})
    await db.classes.delete_many({})
    await db.assignments.delete_many({})
    await db.announcements.delete_many({})
    await db.messages.delete_many({})
    await db.schedules.delete_many({})
    
    # Create sample user
    user_id = ObjectId()
    await db.users.insert_one({
        "_id": user_id,
        "studentId": "S2025CSE045",
        "name": "Ravi Kumar",
        "email": "ravi.student@example.com",
        "course": "B.Tech Computer Science",
        "year": "3rd Year",
        "semester": "6th Semester",
        "phone": "+91 98765 43210",
        "dateOfBirth": datetime(2003, 5, 15),
        "mentor": "Dr. Sharma",
        "enrolledClasses": [],
        "createdAt": datetime.utcnow(),
        "updatedAt": datetime.utcnow()
    })
    
    # Create sample classes
    classes_data = [
        {
            "_id": ObjectId(),
            "name": "Web Development",
            "instructor": "Dr. Smith",
            "students": 45,
            "schedule": "Mon, Wed 10:00 AM",
            "room": "Lab 201",
            "type": "Lecture",
            "status": "Active",
            "enrolledStudents": [user_id],
            "createdAt": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "name": "Data Structures",
            "instructor": "Prof. Johnson",
            "students": 38,
            "schedule": "Tue, Thu 9:00 AM",
            "room": "Room 305",
            "type": "Lecture",
            "status": "Active",
            "enrolledStudents": [user_id],
            "createdAt": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "name": "Operating Systems",
            "instructor": "Dr. Gupta",
            "students": 42,
            "schedule": "Wed, Fri 2:00 PM",
            "room": "Room 301",
            "type": "Lecture",
            "status": "Active",
            "enrolledStudents": [user_id],
            "createdAt": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "name": "Artificial Intelligence",
            "instructor": "Dr. Rao",
            "students": 35,
            "schedule": "Mon, Thu 11:00 AM",
            "room": "Room 402",
            "type": "Lecture",
            "status": "Active",
            "enrolledStudents": [user_id],
            "createdAt": datetime.utcnow()
        }
    ]
    
    class_ids = []
    for class_data in classes_data:
        class_ids.append(class_data["_id"])
        await db.classes.insert_one(class_data)
    
    # Update user with enrolled classes
    await db.users.update_one(
        {"_id": user_id},
        {"$set": {"enrolledClasses": class_ids}}
    )
    
    # Create sample assignments
    assignments_data = [
        {
            "_id": ObjectId(),
            "title": "React Components Project",
            "description": "Build a complete React application using functional components and hooks",
            "course": class_ids[0],  # Web Development
            "dueDate": datetime(2025, 10, 15),
            "priority": "High",
            "submissions": [{
                "student": user_id,
                "status": "Pending",
                "submittedAt": None,
                "fileUrl": None
            }],
            "createdAt": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Sorting Algorithms Implementation",
            "description": "Implement and analyze various sorting algorithms",
            "course": class_ids[1],  # Data Structures
            "dueDate": datetime(2025, 10, 12),
            "priority": "Medium",
            "submissions": [{
                "student": user_id,
                "status": "Submitted",
                "submittedAt": datetime(2025, 10, 10),
                "fileUrl": None
            }],
            "createdAt": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "OS Process Scheduling",
            "description": "Simulate different CPU scheduling algorithms",
            "course": class_ids[2],  # Operating Systems
            "dueDate": datetime(2025, 10, 20),
            "priority": "High",
            "submissions": [{
                "student": user_id,
                "status": "Pending",
                "submittedAt": None,
                "fileUrl": None
            }],
            "createdAt": datetime.utcnow()
        }
    ]
    
    for assignment_data in assignments_data:
        await db.assignments.insert_one(assignment_data)
    
    # Create sample announcements
    announcements_data = [
        {
            "_id": ObjectId(),
            "title": "Midterm Exam Schedule Released",
            "content": "The midterm examination schedule has been published. Please check your individual timetables for specific dates and timings.",
            "category": "Exam",
            "course": "All Courses",
            "priority": "High",
            "isPinned": True,
            "author": "Academic Office",
            "readBy": [],
            "createdAt": datetime(2025, 10, 10, 9, 30)
        },
        {
            "_id": ObjectId(),
            "title": "Assignment 3 Deadline Extended",
            "content": "Due to technical difficulties with the submission portal, the deadline for Assignment 3 has been extended by 48 hours.",
            "category": "Assignment",
            "course": "Web Development",
            "priority": "Medium",
            "isPinned": False,
            "author": "Dr. Smith",
            "readBy": [],
            "createdAt": datetime(2025, 10, 7, 14, 15)
        },
        {
            "_id": ObjectId(),
            "title": "Hackathon Registration Now Open",
            "content": "Annual Inter-College Hackathon registration is now open. Theme: 'AI for Social Good'. Prizes worth $10,000!",
            "category": "Event",
            "course": "Computer Science",
            "priority": "High",
            "isPinned": True,
            "author": "Student Activities",
            "readBy": [],
            "createdAt": datetime(2025, 10, 5, 11, 0)
        }
    ]
    
    for announcement_data in announcements_data:
        await db.announcements.insert_one(announcement_data)
    
    # Create sample messages
    messages_data = [
        {
            "_id": ObjectId(),
            "threadId": "thread_prof_johnson",
            "from": ObjectId(),  # Professor ID (mock)
            "to": user_id,
            "content": "Submit your Data Structures assignment by Friday. Make sure to include proper documentation.",
            "course": "Data Structures",
            "isRead": True,
            "createdAt": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "threadId": "thread_dr_smith",
            "from": ObjectId(),  # Dr. Smith ID (mock)
            "to": user_id,
            "content": "Next class will cover React Hooks in detail. Please review the pre-reading materials I shared.",
            "course": "Web Development",
            "isRead": True,
            "createdAt": datetime.utcnow()
        }
    ]
    
    for message_data in messages_data:
        await db.messages.insert_one(message_data)
    
    print("✅ Sample data initialized successfully!")

# Call this function when needed
# await init_sample_data()