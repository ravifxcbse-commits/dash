from fastapi import APIRouter, Depends, HTTPException, Query, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Optional
from datetime import datetime, timedelta
from bson import ObjectId
import os

from .database import get_database
from .models import (
    User, UserCreate, UserUpdate, Class, ClassCreate, ClassUpdate,
    Assignment, AssignmentCreate, AssignmentUpdate, Announcement, 
    AnnouncementCreate, AnnouncementUpdate, Message, MessageCreate,
    Schedule, ScheduleCreate, DashboardStats, DashboardActivity,
    ActivityItem, LoginRequest, Token
)
from .auth import authenticate_user, create_access_token, get_current_user

# Create router
router = APIRouter()

# Authentication endpoints
@router.post("/auth/login", response_model=Token)
async def login_for_access_token(
    login_data: LoginRequest,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    user = await authenticate_user(db, login_data.email, login_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 30)))
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/auth/profile", response_model=User)
async def get_current_user_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user

@router.put("/auth/profile", response_model=User)
async def update_user_profile(
    profile_update: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    update_data = profile_update.dict(exclude_unset=True)
    if update_data:
        update_data["updatedAt"] = datetime.utcnow()
        await db.users.update_one(
            {"_id": ObjectId(current_user.id)},
            {"$set": update_data}
        )
    
    updated_user = await db.users.find_one({"_id": ObjectId(current_user.id)})
    updated_user["_id"] = str(updated_user["_id"])
    return User(**updated_user)

# Classes endpoints
@router.get("/classes", response_model=List[Class])
async def get_classes(
    search: Optional[str] = Query(None),
    sort_by: Optional[str] = Query("name"),
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    # Build query filter
    query = {"_id": {"$in": [ObjectId(class_id) for class_id in current_user.enrolled_classes]}}
    
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"instructor": {"$regex": search, "$options": "i"}}
        ]
    
    # Build sort order
    sort_order = 1
    if sort_by == "progress":
        sort_order = -1
    
    classes_cursor = db.classes.find(query).sort(sort_by, sort_order)
    classes = await classes_cursor.to_list(1000)
    
    # Convert ObjectId to string and add progress calculation
    result = []
    for class_doc in classes:
        class_doc["_id"] = str(class_doc["_id"])
        # Mock progress calculation
        class_doc["progress"] = hash(class_doc["name"]) % 100
        result.append(Class(**class_doc))
    
    return result

@router.get("/classes/{class_id}", response_model=Class)
async def get_class_details(
    class_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    class_doc = await db.classes.find_one({"_id": ObjectId(class_id)})
    if not class_doc:
        raise HTTPException(status_code=404, detail="Class not found")
    
    class_doc["_id"] = str(class_doc["_id"])
    class_doc["progress"] = hash(class_doc["name"]) % 100
    return Class(**class_doc)

# Assignments endpoints  
@router.get("/assignments", response_model=List[Assignment])
async def get_assignments(
    search: Optional[str] = Query(None),
    status: Optional[str] = Query("all"),
    sort_by: Optional[str] = Query("due"),
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    # Build query filter
    query = {"course": {"$in": [ObjectId(class_id) for class_id in current_user.enrolled_classes]}}
    
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}}
        ]
    
    # Filter by submission status
    if status != "all":
        query["submissions.status"] = status.title()
    
    # Build sort order
    sort_field = "dueDate" if sort_by == "due" else sort_by
    assignments_cursor = db.assignments.find(query).sort(sort_field, 1)
    assignments = await assignments_cursor.to_list(1000)
    
    # Convert ObjectId to string and add course name
    result = []
    for assignment_doc in assignments:
        assignment_doc["_id"] = str(assignment_doc["_id"])
        assignment_doc["course"] = str(assignment_doc["course"])
        
        # Get course name for display
        class_doc = await db.classes.find_one({"_id": ObjectId(assignment_doc["course"])})
        assignment_doc["courseName"] = class_doc["name"] if class_doc else "Unknown Course"
        
        result.append(Assignment(**assignment_doc))
    
    return result

@router.put("/assignments/{assignment_id}")
async def update_assignment_status(
    assignment_id: str,
    status: str,
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    result = await db.assignments.update_one(
        {
            "_id": ObjectId(assignment_id),
            "submissions.student": ObjectId(current_user.id)
        },
        {
            "$set": {
                "submissions.$.status": status,
                "submissions.$.submittedAt": datetime.utcnow() if status == "Submitted" else None
            }
        }
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Assignment not found")
    
    return {"message": "Assignment status updated successfully"}

# Announcements endpoints
@router.get("/announcements", response_model=List[Announcement])
async def get_announcements(
    search: Optional[str] = Query(None),
    category: Optional[str] = Query("all"),
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    # Build query filter
    query = {}
    
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"content": {"$regex": search, "$options": "i"}}
        ]
    
    if category != "all":
        query["category"] = category.title()
    
    # Sort by pinned first, then by created date
    announcements_cursor = db.announcements.find(query).sort([("isPinned", -1), ("createdAt", -1)])
    announcements = await announcements_cursor.to_list(1000)
    
    # Convert ObjectId to string
    result = []
    for announcement_doc in announcements:
        announcement_doc["_id"] = str(announcement_doc["_id"])
        result.append(Announcement(**announcement_doc))
    
    return result

@router.post("/announcements/{announcement_id}/read")
async def mark_announcement_as_read(
    announcement_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    result = await db.announcements.update_one(
        {"_id": ObjectId(announcement_id)},
        {"$addToSet": {"readBy": ObjectId(current_user.id)}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Announcement not found")
    
    return {"message": "Announcement marked as read"}

# Messages endpoints
@router.get("/messages")
async def get_messages(
    search: Optional[str] = Query(None),
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    # Build query filter
    query = {"$or": [{"from": ObjectId(current_user.id)}, {"to": ObjectId(current_user.id)}]}
    
    if search:
        query["$and"] = [
            query,
            {"content": {"$regex": search, "$options": "i"}}
        ]
    
    messages_cursor = db.messages.find(query).sort("createdAt", -1)
    messages = await messages_cursor.to_list(1000)
    
    # Convert ObjectId to string and group by thread
    result = []
    for message_doc in messages:
        message_doc["_id"] = str(message_doc["_id"])
        message_doc["from"] = str(message_doc["from"])
        message_doc["to"] = str(message_doc["to"])
        
        # Add sender info for display
        if str(message_doc["from"]) != str(current_user.id):
            # This is a received message - mock sender info
            if "prof" in message_doc.get("threadId", "").lower():
                message_doc["fromName"] = "Prof. Johnson" if "johnson" in message_doc["threadId"] else "Dr. Smith"
                message_doc["avatar"] = "PJ" if "johnson" in message_doc["threadId"] else "DS"
                message_doc["isTeacher"] = True
            else:
                message_doc["fromName"] = "Alex Kumar"
                message_doc["avatar"] = "AK"
                message_doc["isTeacher"] = False
        
        result.append(message_doc)
    
    return result

@router.post("/messages")
async def send_message(
    message_data: MessageCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    # Create thread ID
    thread_id = f"thread_{current_user.id}_{message_data.to_user}"
    
    message_doc = {
        "threadId": thread_id,
        "from": ObjectId(current_user.id),
        "to": ObjectId(message_data.to_user),
        "content": message_data.content,
        "course": message_data.course,
        "isRead": False,
        "createdAt": datetime.utcnow()
    }
    
    result = await db.messages.insert_one(message_doc)
    message_doc["_id"] = str(result.inserted_id)
    
    return {"message": "Message sent successfully", "id": str(result.inserted_id)}

# Schedule endpoints
@router.get("/schedule")
async def get_schedule(
    week_offset: int = Query(0),
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    # Mock schedule data based on user's enrolled classes
    enrolled_classes = await db.classes.find(
        {"_id": {"$in": [ObjectId(class_id) for class_id in current_user.enrolled_classes]}}
    ).to_list(1000)
    
    # Create schedule structure
    schedule_data = [
        {"day": "Monday", "classes": []},
        {"day": "Tuesday", "classes": []},
        {"day": "Wednesday", "classes": []},
        {"day": "Thursday", "classes": []},
        {"day": "Friday", "classes": []}
    ]
    
    # Distribute classes across the week (mock logic)
    for i, class_doc in enumerate(enrolled_classes):
        day_index = i % 5  # Distribute across weekdays
        schedule_data[day_index]["classes"].append({
            "name": class_doc["name"],
            "time": class_doc["schedule"].split()[-2:] if len(class_doc["schedule"].split()) >= 2 
                   else ["10:00", "AM"],
            "instructor": class_doc["instructor"],
            "room": class_doc["room"],
            "type": class_doc["type"]
        })
    
    return schedule_data

# Dashboard endpoints
@router.get("/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    # Get active classes count
    active_classes = await db.classes.count_documents({
        "_id": {"$in": [ObjectId(class_id) for class_id in current_user.enrolled_classes]},
        "status": "Active"
    })
    
    # Get pending assignments count
    pending_assignments = await db.assignments.count_documents({
        "course": {"$in": [ObjectId(class_id) for class_id in current_user.enrolled_classes]},
        "submissions": {
            "$elemMatch": {
                "student": ObjectId(current_user.id),
                "status": "Pending"
            }
        }
    })
    
    # Get new announcements count (last 7 days)
    week_ago = datetime.utcnow() - timedelta(days=7)
    new_announcements = await db.announcements.count_documents({
        "createdAt": {"$gte": week_ago},
        "readBy": {"$ne": ObjectId(current_user.id)}
    })
    
    return DashboardStats(
        activeClasses=active_classes,
        pendingAssignments=pending_assignments,
        newAnnouncements=new_announcements,
        overallProgress=87  # Mock progress percentage
    )

@router.get("/dashboard/activity", response_model=DashboardActivity)
async def get_dashboard_activity(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    # Mock recent activity data
    activities = [
        ActivityItem(activity="Assignment submitted: React Components", time="2 hours ago"),
        ActivityItem(activity="New announcement in Web Development", time="4 hours ago"),
        ActivityItem(activity="Joined AI class session", time="1 day ago"),
        ActivityItem(activity="Message from Prof. Johnson", time="2 days ago")
    ]
    
    return DashboardActivity(recentActivity=activities)