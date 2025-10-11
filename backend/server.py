from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta

from models import (
    User, UserCreate, UserLogin, UserInDB, Token, UserRole,
    Post, PostCreate, PostCategory,
    Message, MessageCreate,
    Product, ProductCreate, ProductCategory,
    Transaction, TransactionCreate, TransactionStatus
)
from auth import (
    verify_password, get_password_hash, create_access_token,
    get_current_user, get_current_admin
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'lwo_forum')]

# Create the main app without a prefix
app = FastAPI(title="LWO Crack Forum API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ============= STARTUP: CREATE ADMIN USER =============
@app.on_event("startup")
async def startup_event():
    """Create admin user on startup if doesn't exist"""
    admin_email = "leronru30@gmail.com"
    admin_exists = await db.users.find_one({"email": admin_email})
    
    if not admin_exists:
        admin_user = {
            "id": str(uuid.uuid4()),
            "email": admin_email,
            "username": "AdminLeron",
            "password_hash": get_password_hash("leronwaldo"),
            "role": UserRole.ADMIN,
            "avatar": "default-avatar.jpg",
            "is_active": True,
            "created_at": datetime.utcnow().isoformat(),
            "last_seen": datetime.utcnow().isoformat()
        }
        await db.users.insert_one(admin_user)
        logger.info(f"Admin user created: {admin_email}")
    else:
        # Update admin password if it exists
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": get_password_hash("leronwaldo")}}
        )
        logger.info("Admin user already exists, password updated")

# ============= AUTH ROUTES =============
@api_router.post("/auth/register", response_model=Token)
async def register(user_data: UserCreate):
    """Register a new user"""
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Check username
    existing_username = await db.users.find_one({"username": user_data.username})
    if existing_username:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already taken"
        )
    
    # Create new user
    user_id = str(uuid.uuid4())
    new_user = {
        "id": user_id,
        "email": user_data.email,
        "username": user_data.username,
        "password_hash": get_password_hash(user_data.password),
        "role": UserRole.USER,
        "avatar": "default-avatar.jpg",
        "is_active": True,
        "created_at": datetime.utcnow().isoformat()
    }
    
    await db.users.insert_one(new_user)
    
    # Create token
    access_token = create_access_token(
        data={"sub": user_id, "email": user_data.email, "role": UserRole.USER}
    )
    
    user = User(
        id=user_id,
        email=user_data.email,
        username=user_data.username,
        role=UserRole.USER
    )
    
    return Token(access_token=access_token, user=user)

@api_router.post("/auth/login", response_model=Token)
async def login(credentials: UserLogin):
    """Login user"""
    user = await db.users.find_one({"email": credentials.email})
    
    if not user or not verify_password(credentials.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    if not user.get("is_active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is disabled"
        )
    
    # Update last seen
    await db.users.update_one(
        {"id": user["id"]},
        {"$set": {"last_seen": datetime.utcnow().isoformat()}}
    )
    
    # Create token
    access_token = create_access_token(
        data={"sub": user["id"], "email": user["email"], "role": user["role"]}
    )
    
    user_obj = User(
        id=user["id"],
        email=user["email"],
        username=user["username"],
        role=user["role"],
        avatar=user.get("avatar", "default-avatar.jpg")
    )
    
    return Token(access_token=access_token, user=user_obj)

@api_router.get("/auth/me", response_model=User)
async def get_me(current_user: dict = Depends(get_current_user)):
    """Get current user info"""
    user = await db.users.find_one({"id": current_user["sub"]}, {"_id": 0, "password_hash": 0})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return User(**user)

# ============= USER ROUTES =============
@api_router.get("/users/{user_id}", response_model=User)
async def get_user(user_id: str):
    """Get user profile by ID"""
    user = await db.users.find_one({"id": user_id}, {"_id": 0, "password_hash": 0})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return User(**user)

@api_router.get("/users", response_model=List[User])
async def get_users(skip: int = 0, limit: int = 50):
    """Get all users (for admin)"""
    users = await db.users.find({}, {"_id": 0, "password_hash": 0}).skip(skip).limit(limit).to_list(limit)
    return [User(**u) for u in users]

# ============= POST ROUTES =============
@api_router.post("/posts", response_model=Post)
async def create_post(post_data: PostCreate, current_user: dict = Depends(get_current_user)):
    """Create a new post"""
    user = await db.users.find_one({"id": current_user["sub"]})
    
    post_id = str(uuid.uuid4())
    new_post = {
        "id": post_id,
        "title": post_data.title,
        "content": post_data.content,
        "category": post_data.category,
        "user_id": current_user["sub"],
        "username": user["username"],
        "created_at": datetime.utcnow().isoformat(),
        "views": 0,
        "replies_count": 0
    }
    
    await db.posts.insert_one(new_post)
    return Post(**new_post)

@api_router.get("/posts", response_model=List[Post])
async def get_posts(category: Optional[PostCategory] = None, skip: int = 0, limit: int = 50):
    """Get all posts, optionally filtered by category"""
    query = {"category": category} if category else {}
    posts = await db.posts.find(query, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    return [Post(**p) for p in posts]

@api_router.get("/posts/{post_id}", response_model=Post)
async def get_post(post_id: str):
    """Get a single post by ID"""
    post = await db.posts.find_one({"id": post_id}, {"_id": 0})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Increment views
    await db.posts.update_one({"id": post_id}, {"$inc": {"views": 1}})
    post["views"] += 1
    
    return Post(**post)

# ============= MESSAGE/REPLY ROUTES =============
@api_router.post("/messages", response_model=Message)
async def create_message(message_data: MessageCreate, current_user: dict = Depends(get_current_user)):
    """Create a reply to a post"""
    user = await db.users.find_one({"id": current_user["sub"]})
    
    message_id = str(uuid.uuid4())
    new_message = {
        "id": message_id,
        "post_id": message_data.post_id,
        "user_id": current_user["sub"],
        "username": user["username"],
        "content": message_data.content,
        "created_at": datetime.utcnow().isoformat()
    }
    
    await db.messages.insert_one(new_message)
    
    # Update post replies count
    await db.posts.update_one({"id": message_data.post_id}, {"$inc": {"replies_count": 1}})
    
    return Message(**new_message)

@api_router.get("/messages/{post_id}", response_model=List[Message])
async def get_messages(post_id: str):
    """Get all messages for a post"""
    messages = await db.messages.find({"post_id": post_id}, {"_id": 0}).sort("created_at", 1).to_list(1000)
    return [Message(**m) for m in messages]

# ============= PRODUCT ROUTES =============
@api_router.get("/products", response_model=List[Product])
async def get_products(category: Optional[ProductCategory] = None):
    """Get all products"""
    query = {"category": category, "is_available": True} if category else {"is_available": True}
    products = await db.products.find(query, {"_id": 0}).to_list(1000)
    return [Product(**p) for p in products]

@api_router.post("/products", response_model=Product)
async def create_product(product_data: ProductCreate, current_user: dict = Depends(get_current_admin)):
    """Create a new product (admin only)"""
    product_id = str(uuid.uuid4())
    new_product = {
        "id": product_id,
        **product_data.model_dump(),
        "created_at": datetime.utcnow().isoformat(),
        "is_available": True
    }
    
    await db.products.insert_one(new_product)
    return Product(**new_product)

# ============= ADMIN ROUTES =============
@api_router.post("/admin/users/{user_id}/upgrade-vip")
async def upgrade_to_vip(user_id: str, current_user: dict = Depends(get_current_admin)):
    """Upgrade user to VIP (admin only)"""
    result = await db.users.update_one(
        {"id": user_id},
        {"$set": {"role": UserRole.VIP}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {"message": "User upgraded to VIP successfully"}

@api_router.get("/admin/stats")
async def get_stats(current_user: dict = Depends(get_current_admin)):
    """Get forum statistics (admin only)"""
    users_count = await db.users.count_documents({})
    posts_count = await db.posts.count_documents({})
    messages_count = await db.messages.count_documents({})
    
    return {
        "total_users": users_count,
        "total_posts": posts_count,
        "total_messages": messages_count
    }

# ============= STRIPE PAYMENT ROUTES =============
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest
from fastapi import Request as FastAPIRequest

# VIP Package pricing
VIP_PACKAGES = {
    "vip_monthly": {"amount": 99.0, "currency": "try", "name": "VIP Üyelik - Aylık"}
}

@api_router.post("/payments/checkout/session", response_model=CheckoutSessionResponse)
async def create_checkout_session(
    package_id: str,
    origin_url: str,
    current_user: dict = Depends(get_current_user),
    request: FastAPIRequest = None
):
    """Create Stripe checkout session for VIP purchase"""
    # Validate package
    if package_id not in VIP_PACKAGES:
        raise HTTPException(status_code=400, detail="Geçersiz paket")
    
    package = VIP_PACKAGES[package_id]
    
    # Initialize Stripe
    stripe_api_key = os.environ.get("STRIPE_API_KEY")
    if not stripe_api_key:
        raise HTTPException(status_code=500, detail="Stripe API key not configured")
    
    # Create webhook URL
    host_url = str(request.base_url).rstrip('/')
    webhook_url = f"{host_url}/api/webhook/stripe"
    
    stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
    
    # Build success/cancel URLs
    success_url = f"{origin_url}/vip?session_id={{CHECKOUT_SESSION_ID}}&success=true"
    cancel_url = f"{origin_url}/vip?cancel=true"
    
    # Create checkout request
    checkout_request = CheckoutSessionRequest(
        amount=package["amount"],
        currency=package["currency"],
        success_url=success_url,
        cancel_url=cancel_url,
        metadata={
            "user_id": current_user["sub"],
            "package_id": package_id,
            "username": current_user.get("email", "")
        }
    )
    
    # Create session
    session = await stripe_checkout.create_checkout_session(checkout_request)
    
    # Store transaction in database
    transaction_id = str(uuid.uuid4())
    transaction_doc = {
        "id": transaction_id,
        "session_id": session.session_id,
        "user_id": current_user["sub"],
        "package_id": package_id,
        "amount": package["amount"],
        "currency": package["currency"],
        "payment_status": "pending",
        "status": "initiated",
        "created_at": datetime.utcnow().isoformat()
    }
    await db.payment_transactions.insert_one(transaction_doc)
    
    return session

@api_router.get("/payments/checkout/status/{session_id}", response_model=CheckoutStatusResponse)
async def get_checkout_status(
    session_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get checkout session status"""
    stripe_api_key = os.environ.get("STRIPE_API_KEY")
    webhook_url = ""  # Not needed for status check
    stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
    
    # Get status from Stripe
    status = await stripe_checkout.get_checkout_status(session_id)
    
    # Update transaction in database if paid
    if status.payment_status == "paid":
        transaction = await db.payment_transactions.find_one({"session_id": session_id})
        
        if transaction and transaction.get("payment_status") != "paid":
            # Update transaction
            await db.payment_transactions.update_one(
                {"session_id": session_id},
                {"$set": {"payment_status": "paid", "status": "completed", "completed_at": datetime.utcnow().isoformat()}}
            )
            
            # Upgrade user to VIP
            user_id = transaction["user_id"]
            await db.users.update_one(
                {"id": user_id},
                {"$set": {"role": UserRole.VIP}}
            )
            
            logger.info(f"User {user_id} upgraded to VIP after successful payment")
    
    return status

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: FastAPIRequest):
    """Handle Stripe webhook events"""
    stripe_api_key = os.environ.get("STRIPE_API_KEY")
    webhook_url = ""  # Not needed for webhook handling
    stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
    
    body = await request.body()
    signature = request.headers.get("Stripe-Signature")
    
    try:
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        # Handle successful payment
        if webhook_response.payment_status == "paid":
            session_id = webhook_response.session_id
            transaction = await db.payment_transactions.find_one({"session_id": session_id})
            
            if transaction and transaction.get("payment_status") != "paid":
                # Update transaction
                await db.payment_transactions.update_one(
                    {"session_id": session_id},
                    {"$set": {"payment_status": "paid", "status": "completed", "completed_at": datetime.utcnow().isoformat()}}
                )
                
                # Upgrade user to VIP
                user_id = transaction["user_id"]
                await db.users.update_one(
                    {"id": user_id},
                    {"$set": {"role": UserRole.VIP}}
                )
                
                logger.info(f"Webhook: User {user_id} upgraded to VIP")
        
        return {"status": "success"}
    except Exception as e:
        logger.error(f"Webhook error: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))

# ============= STATS & ONLINE USERS ROUTES =============
@api_router.get("/stats/home")
async def get_home_stats():
    """Get home page statistics"""
    users_count = await db.users.count_documents({})
    posts_count = await db.posts.count_documents({})
    messages_count = await db.messages.count_documents({})
    
    # Get online users (users active in last 5 minutes)
    five_minutes_ago = datetime.utcnow() - timedelta(minutes=5)
    online_users = await db.users.find(
        {"last_seen": {"$gte": five_minutes_ago.isoformat()}},
        {"_id": 0, "username": 1}
    ).to_list(100)
    
    # Get latest posts
    latest_posts = await db.posts.find(
        {},
        {"_id": 0, "id": 1, "title": 1, "category": 1, "username": 1, "created_at": 1}
    ).sort("created_at", -1).limit(10).to_list(10)
    
    return {
        "total_users": users_count,
        "total_posts": posts_count,
        "total_messages": messages_count,
        "online_users": [u["username"] for u in online_users],
        "latest_posts": latest_posts
    }

@api_router.post("/users/update-activity")
async def update_user_activity(current_user: dict = Depends(get_current_user)):
    """Update user's last seen timestamp"""
    await db.users.update_one(
        {"id": current_user["sub"]},
        {"$set": {"last_seen": datetime.utcnow().isoformat()}}
    )
    return {"status": "updated"}

# ============= BASIC ROUTES =============
@api_router.get("/")
async def root():
    return {"message": "LWO Crack Forum API", "status": "running"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()