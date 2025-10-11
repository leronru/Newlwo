from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    ADMIN = "admin"
    VIP = "vip"
    USER = "user"

class UserBase(BaseModel):
    email: EmailStr
    username: str

class UserCreate(BaseModel):
    email: EmailStr
    username: str
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    email: EmailStr
    username: str
    role: UserRole = UserRole.USER
    avatar: str = "default-avatar.jpg"
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    coins: int = 100
    post_count: int = 0
    like_count: int = 0
    comment_count: int = 0
    rank: str = "Çaylak"
    last_daily_bonus: Optional[datetime] = None

class UserInDB(User):
    password_hash: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: User

# Posts / Topics
class PostCategory(str, Enum):
    GENERAL = "general"
    CRACK = "crack"
    SUPPORT = "support"
    VIP = "vip"
    MARKET = "market"

class PostCreate(BaseModel):
    title: str
    content: str
    category: PostCategory

class Post(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    title: str
    content: str
    category: PostCategory
    user_id: str
    username: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    views: int = 0
    replies_count: int = 0
    likes: List[str] = []
    like_count: int = 0

# Messages / Replies
class MessageCreate(BaseModel):
    post_id: str
    content: str

class Message(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    post_id: str
    user_id: str
    username: str
    content: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Products
class ProductCategory(str, Enum):
    SCRIPT = "script"
    PREMIUM_ACCOUNT = "premium_account"
    LICENSE = "license"
    GAME = "game"
    
class ProductCreate(BaseModel):
    name: str
    description: str
    price: float
    category: ProductCategory
    telegram_link: Optional[str] = None
    image_url: Optional[str] = None

class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    description: str
    price: float
    category: ProductCategory
    telegram_link: Optional[str] = None
    image_url: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    is_available: bool = True

# Transactions
class TransactionStatus(str, Enum):
    PENDING = "pending"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"

class TransactionCreate(BaseModel):
    product_id: str
    amount: float

class Transaction(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    user_id: str
    product_id: str
    amount: float
    status: TransactionStatus = TransactionStatus.PENDING
    stripe_payment_intent: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    completed_at: Optional[datetime] = None
