from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime
from bson import ObjectId
import uuid

class PyObjectId(ObjectId):
    @classmethod
    def __get_pydantic_core_schema__(cls, source_type, handler):
        from pydantic_core import core_schema
        return core_schema.with_info_plain_validator_function(
            cls.validate,
            serialization=core_schema.to_string_ser_schema(),
        )

    @classmethod
    def validate(cls, v, info=None):
        if isinstance(v, ObjectId):
            return str(v)
        if isinstance(v, str):
            if ObjectId.is_valid(v):
                return v
            raise ValueError("Invalid ObjectId")
        raise ValueError("Invalid ObjectId")

# User Models
class UserBase(BaseModel):
    student_id: str = Field(..., alias="studentId")
    name: str
    email: EmailStr
    course: str
    year: str
    semester: str
    phone: Optional[str] = None
    date_of_birth: Optional[datetime] = Field(None, alias="dateOfBirth")
    mentor: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    date_of_birth: Optional[datetime] = Field(None, alias="dateOfBirth")
    mentor: Optional[str] = None

class User(UserBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    enrolled_classes: List[PyObjectId] = Field(default=[], alias="enrolledClasses")
    created_at: datetime = Field(default_factory=datetime.utcnow, alias="createdAt")
    updated_at: datetime = Field(default_factory=datetime.utcnow, alias="updatedAt")

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# Class Models
class ClassBase(BaseModel):
    name: str
    instructor: str
    students: int = 0
    schedule: str
    room: str
    type: str = "Lecture"  # "Lecture", "Lab", "Discussion"
    status: str = "Active"  # "Active", "Completed"

class ClassCreate(ClassBase):
    pass

class ClassUpdate(BaseModel):
    name: Optional[str] = None
    instructor: Optional[str] = None
    schedule: Optional[str] = None
    room: Optional[str] = None
    type: Optional[str] = None
    status: Optional[str] = None

class Class(ClassBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    enrolled_students: List[PyObjectId] = Field(default=[], alias="enrolledStudents")
    created_at: datetime = Field(default_factory=datetime.utcnow, alias="createdAt")

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# Assignment Models
class AssignmentSubmission(BaseModel):
    student: PyObjectId
    status: str = "Pending"  # "Pending", "Submitted"
    submitted_at: Optional[datetime] = Field(None, alias="submittedAt")
    file_url: Optional[str] = Field(None, alias="fileUrl")

class AssignmentBase(BaseModel):
    title: str
    description: str
    course: PyObjectId
    due_date: datetime = Field(alias="dueDate")
    priority: str = "Medium"  # "High", "Medium", "Low"

class AssignmentCreate(AssignmentBase):
    pass

class AssignmentUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    due_date: Optional[datetime] = Field(None, alias="dueDate")
    priority: Optional[str] = None

class Assignment(AssignmentBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    submissions: List[AssignmentSubmission] = Field(default=[])
    created_at: datetime = Field(default_factory=datetime.utcnow, alias="createdAt")

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# Announcement Models
class AnnouncementBase(BaseModel):
    title: str
    content: str
    category: str = "General"  # "Exam", "Assignment", "Event", "General"
    course: str
    priority: str = "Medium"  # "High", "Medium", "Low"
    is_pinned: bool = Field(False, alias="isPinned")
    author: str

class AnnouncementCreate(AnnouncementBase):
    pass

class AnnouncementUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    category: Optional[str] = None
    course: Optional[str] = None
    priority: Optional[str] = None
    is_pinned: Optional[bool] = Field(None, alias="isPinned")

class Announcement(AnnouncementBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    read_by: List[PyObjectId] = Field(default=[], alias="readBy")
    created_at: datetime = Field(default_factory=datetime.utcnow, alias="createdAt")

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# Message Models
class MessageBase(BaseModel):
    thread_id: str = Field(alias="threadId")
    from_user: PyObjectId = Field(alias="from")
    to_user: PyObjectId = Field(alias="to")
    content: str
    course: str
    is_read: bool = Field(False, alias="isRead")

class MessageCreate(BaseModel):
    to_user: PyObjectId = Field(alias="to")
    content: str
    course: str

class Message(MessageBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    created_at: datetime = Field(default_factory=datetime.utcnow, alias="createdAt")

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# Schedule Models
class ScheduledClass(BaseModel):
    class_id: PyObjectId = Field(alias="classId")
    time: str
    room: str
    type: str

class ScheduleBase(BaseModel):
    day: str
    classes: List[ScheduledClass] = Field(default=[])
    week_offset: int = Field(0, alias="weekOffset")

class ScheduleCreate(ScheduleBase):
    pass

class Schedule(ScheduleBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    created_at: datetime = Field(default_factory=datetime.utcnow, alias="createdAt")

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# Dashboard Models
class DashboardStats(BaseModel):
    active_classes: int = Field(alias="activeClasses")
    pending_assignments: int = Field(alias="pendingAssignments")
    new_announcements: int = Field(alias="newAnnouncements")
    overall_progress: int = Field(alias="overallProgress")

class ActivityItem(BaseModel):
    activity: str
    time: str

class DashboardActivity(BaseModel):
    recent_activity: List[ActivityItem] = Field(alias="recentActivity")

# Authentication Models
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str