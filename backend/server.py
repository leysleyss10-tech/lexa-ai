from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Header, Request, Response
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone, timedelta
import asyncio
from PyPDF2 import PdfReader
import io
from emergentintegrations.llm.chat import LlmChat, UserMessage
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutSessionRequest

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

logger = logging.getLogger(__name__)

# Comprehensive Legal regulations database (Real Estate + General Legal)
MOCK_REGULATIONS = {
    "real_estate": [
        {
            "id": "reg_re_001",
            "title": "Residential Lease Agreement Requirements",
            "category": "Real Estate - Tenant Rights",
            "content": "All residential leases must include: property description, rent amount and due date, security deposit terms, maintenance responsibilities, termination notice period (minimum 30 days), and habitability warranties.",
            "effective_date": "2020-01-01"
        },
        {
            "id": "reg_re_002",
            "title": "Security Deposit Regulations",
            "category": "Real Estate - Financial Protection",
            "content": "Security deposits cannot exceed 2 months' rent. Must be held in separate escrow account. Landlord must return deposit within 30 days with itemized deductions.",
            "effective_date": "2019-06-15"
        },
        {
            "id": "reg_re_003",
            "title": "Property Disclosure Requirements",
            "category": "Real Estate - Compliance",
            "content": "Sellers must disclose all material defects, environmental hazards, and property history. Failure to disclose can result in contract voidance and legal liability.",
            "effective_date": "2021-03-10"
        }
    ],
    "commercial": [
        {
            "id": "reg_com_001",
            "title": "Contract Formation Requirements",
            "category": "Commercial - Contract Law",
            "content": "Valid contracts require: offer, acceptance, consideration, mutual consent, legal purpose, and capacity. Written contracts required for amounts over $500.",
            "effective_date": "2018-01-01"
        },
        {
            "id": "reg_com_002",
            "title": "Force Majeure Clauses",
            "category": "Commercial - Risk Management",
            "content": "Force majeure provisions must clearly define triggering events, notification procedures, and remedies. COVID-19 has expanded interpretation of unforeseeable circumstances.",
            "effective_date": "2020-05-01"
        },
        {
            "id": "reg_com_003",
            "title": "Indemnification Standards",
            "category": "Commercial - Liability",
            "content": "Indemnity clauses must be clear, mutual where appropriate, and comply with state limitations. Cannot indemnify for own gross negligence or intentional misconduct.",
            "effective_date": "2019-09-15"
        }
    ],
    "employment": [
        {
            "id": "reg_emp_001",
            "title": "At-Will Employment Disclaimer",
            "category": "Employment - Termination",
            "content": "Employment agreements must clearly state at-will nature unless specific term/cause provisions apply. Implied contract exceptions must be avoided in handbooks.",
            "effective_date": "2020-01-01"
        },
        {
            "id": "reg_emp_002",
            "title": "Non-Compete Restrictions",
            "category": "Employment - Post-Employment",
            "content": "Non-compete clauses must be reasonable in time, geography, and scope. Many jurisdictions limit enforceability. California generally prohibits most non-competes.",
            "effective_date": "2021-07-01"
        },
        {
            "id": "reg_emp_003",
            "title": "Wage and Hour Compliance",
            "category": "Employment - Compensation",
            "content": "Must comply with FLSA standards: minimum wage, overtime (1.5x for 40+ hours), proper classification (exempt vs non-exempt), and accurate recordkeeping.",
            "effective_date": "2019-03-01"
        }
    ],
    "nda": [
        {
            "id": "reg_nda_001",
            "title": "Confidential Information Definition",
            "category": "NDA - Scope",
            "content": "NDAs must clearly define confidential information. Include exceptions: publicly available, independently developed, or rightfully received from third parties.",
            "effective_date": "2020-06-01"
        },
        {
            "id": "reg_nda_002",
            "title": "Duration and Termination",
            "category": "NDA - Terms",
            "content": "Confidentiality obligations should have reasonable time limits (typically 2-5 years). Perpetual terms may be unenforceable. Include clear return/destruction provisions.",
            "effective_date": "2019-11-15"
        }
    ],
    "litigation": [
        {
            "id": "reg_lit_001",
            "title": "Statute of Limitations",
            "category": "Litigation - Timing",
            "content": "Contract claims typically: 4-6 years written, 2-3 years oral. Personal injury: 1-3 years. Fraud: 2-4 years from discovery. Must file within applicable period.",
            "effective_date": "2020-01-01"
        },
        {
            "id": "reg_lit_002",
            "title": "Discovery Obligations",
            "category": "Litigation - Procedure",
            "content": "Parties must preserve relevant evidence, respond to discovery requests timely, and supplement responses. Failure can result in sanctions or adverse inference.",
            "effective_date": "2021-02-01"
        }
    ]
}

# Pydantic Models
class User(BaseModel):
    user_id: str
    email: str
    name: str
    picture: Optional[str] = None
    subscription_status: str = "free"  # free, basic, pro
    analysis_count: int = 0  # Total analyses used this month
    analysis_reset_date: Optional[str] = None  # Monthly reset date
    created_at: datetime

# Subscription tier limits
TIER_LIMITS = {
    "free": 3,      # 3 analyses total (not monthly)
    "basic": 20,    # 20 analyses per month
    "pro": -1       # Unlimited (-1 means no limit)
}

class SessionRequest(BaseModel):
    session_id: str

class Contract(BaseModel):
    contract_id: str
    user_id: str
    filename: str
    upload_date: datetime
    file_size: int
    document_type: str = "general"  # real_estate, commercial, employment, nda, litigation, general
    status: str = "pending"
    text_content: Optional[str] = None

class ComplianceReport(BaseModel):
    report_id: str
    contract_id: str
    user_id: str
    analysis_date: datetime
    compliance_score: float
    issues_found: List[Dict]
    recommendations: List[str]
    regulations_checked: List[str]

class SubscriptionCheckoutRequest(BaseModel):
    origin_url: str

class NotificationSettings(BaseModel):
    user_id: str
    email_enabled: bool = True
    push_enabled: bool = False
    push_subscription: Optional[Dict] = None

class PushSubscription(BaseModel):
    endpoint: str
    keys: Dict[str, str]

# Helper function to get user from session token
async def get_current_user(authorization: Optional[str] = Header(None), session_token: Optional[str] = None) -> User:
    token = None
    
    # Check cookie first
    if session_token:
        token = session_token
    # Then check Authorization header
    elif authorization and authorization.startswith("Bearer "):
        token = authorization.replace("Bearer ", "")
    
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Find session
    session_doc = await db.user_sessions.find_one({"session_token": token}, {"_id": 0})
    if not session_doc:
        raise HTTPException(status_code=401, detail="Invalid session")
    
    # Check expiry
    expires_at = session_doc["expires_at"]
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < datetime.now(timezone.utc):
        raise HTTPException(status_code=401, detail="Session expired")
    
    # Get user
    user_doc = await db.users.find_one({"user_id": session_doc["user_id"]}, {"_id": 0})
    if not user_doc:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Handle datetime conversion
    if isinstance(user_doc['created_at'], str):
        user_doc['created_at'] = datetime.fromisoformat(user_doc['created_at'])
    
    return User(**user_doc)

# Auth endpoints
@api_router.post("/auth/session")
async def create_session(request: SessionRequest, response: Response):
    """Exchange session_id for user data and session_token"""
    import httpx
    
    try:
        async with httpx.AsyncClient() as client:
            resp = await client.get(
                "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
                headers={"X-Session-ID": request.session_id}
            )
            
            if resp.status_code != 200:
                raise HTTPException(status_code=401, detail="Invalid session_id")
            
            data = resp.json()
            
            # Check if user exists
            existing_user = await db.users.find_one({"email": data["email"]}, {"_id": 0})
            
            if existing_user:
                user_id = existing_user["user_id"]
                # Update user info
                await db.users.update_one(
                    {"user_id": user_id},
                    {"$set": {
                        "name": data["name"],
                        "picture": data.get("picture")
                    }}
                )
            else:
                # Create new user
                user_id = f"user_{uuid.uuid4().hex[:12]}"
                user_doc = {
                    "user_id": user_id,
                    "email": data["email"],
                    "name": data["name"],
                    "picture": data.get("picture"),
                    "subscription_status": "free",
                    "created_at": datetime.now(timezone.utc).isoformat()
                }
                await db.users.insert_one(user_doc)
            
            # Create session
            session_token = data["session_token"]
            session_doc = {
                "user_id": user_id,
                "session_token": session_token,
                "expires_at": (datetime.now(timezone.utc) + timedelta(days=7)).isoformat(),
                "created_at": datetime.now(timezone.utc).isoformat()
            }
            await db.user_sessions.insert_one(session_doc)
            
            # Set cookie
            response.set_cookie(
                key="session_token",
                value=session_token,
                httponly=True,
                secure=True,
                samesite="none",
                path="/",
                max_age=7*24*60*60
            )
            
            # Get full user data
            user_doc = await db.users.find_one({"user_id": user_id}, {"_id": 0})
            return user_doc
            
    except Exception as e:
        logger.error(f"Session creation failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/auth/me")
async def get_current_user_info(request: Request):
    """Get current user info from session token"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    
    user = await get_current_user(authorization=authorization, session_token=session_token)
    return user

@api_router.post("/auth/logout")
async def logout(request: Request, response: Response):
    """Logout user and clear session"""
    session_token = request.cookies.get("session_token")
    
    if session_token:
        await db.user_sessions.delete_one({"session_token": session_token})
    
    response.delete_cookie(key="session_token", path="/")
    return {"message": "Logged out successfully"}

@api_router.get("/user/quota")
async def get_user_quota(request: Request):
    """Get user's analysis quota information"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    quota_info = await check_analysis_quota(user.user_id, user.subscription_status)
    
    return {
        "subscription_tier": user.subscription_status,
        "analyses_used": quota_info.get("used", 0),
        "analyses_limit": quota_info.get("limit", 3),
        "analyses_remaining": quota_info.get("remaining", 0),
        "can_analyze": quota_info.get("allowed", False)
    }

# Contract endpoints
@api_router.post("/contracts/upload")
async def upload_contract(
    file: UploadFile = File(...),
    document_type: str = "general",
    request: Request = None
):
    """Upload a legal document"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    # Validate file type
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")
    
    # Validate document type
    valid_types = ["real_estate", "commercial", "employment", "nda", "litigation", "general"]
    if document_type not in valid_types:
        document_type = "general"
    
    # Read file content
    content = await file.read()
    file_size = len(content)
    
    # Extract text from PDF
    try:
        pdf_reader = PdfReader(io.BytesIO(content))
        text_content = ""
        for page in pdf_reader.pages:
            text_content += page.extract_text()
    except Exception as e:
        logger.error(f"PDF parsing error: {str(e)}")
        raise HTTPException(status_code=400, detail="Failed to parse PDF")
    
    # Create contract record
    contract_id = f"contract_{uuid.uuid4().hex[:12]}"
    contract_doc = {
        "contract_id": contract_id,
        "user_id": user.user_id,
        "filename": file.filename,
        "upload_date": datetime.now(timezone.utc).isoformat(),
        "file_size": file_size,
        "document_type": document_type,
        "status": "uploaded",
        "text_content": text_content[:10000]  # Store first 10k chars
    }
    
    await db.contracts.insert_one(contract_doc)
    
    return {
        "contract_id": contract_id,
        "filename": file.filename,
        "document_type": document_type,
        "status": "uploaded"
    }

@api_router.get("/contracts/list")
async def list_contracts(request: Request):
    """List user's contracts"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    contracts = await db.contracts.find(
        {"user_id": user.user_id},
        {"_id": 0, "text_content": 0}
    ).sort("upload_date", -1).to_list(100)
    
    return contracts

@api_router.get("/contracts/{contract_id}")
async def get_contract(contract_id: str, request: Request):
    """Get contract details"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    contract = await db.contracts.find_one(
        {"contract_id": contract_id, "user_id": user.user_id},
        {"_id": 0}
    )
    
    if not contract:
        raise HTTPException(status_code=404, detail="Contract not found")
    
    return contract

# Helper function to check and update analysis quota
async def check_analysis_quota(user_id: str, subscription_status: str) -> dict:
    """Check if user has remaining analyses and return quota info"""
    user_doc = await db.users.find_one({"user_id": user_id}, {"_id": 0})
    
    if not user_doc:
        return {"allowed": False, "reason": "User not found"}
    
    analysis_count = user_doc.get("analysis_count", 0)
    tier = subscription_status or "free"
    limit = TIER_LIMITS.get(tier, 3)
    
    # Pro users have unlimited
    if limit == -1:
        return {"allowed": True, "remaining": "unlimited", "used": analysis_count, "limit": "unlimited"}
    
    # For basic users, check monthly reset
    if tier == "basic":
        reset_date = user_doc.get("analysis_reset_date")
        if reset_date:
            reset_dt = datetime.fromisoformat(reset_date)
            if datetime.now(timezone.utc) > reset_dt:
                # Reset monthly quota
                await db.users.update_one(
                    {"user_id": user_id},
                    {"$set": {
                        "analysis_count": 0,
                        "analysis_reset_date": (datetime.now(timezone.utc) + timedelta(days=30)).isoformat()
                    }}
                )
                analysis_count = 0
    
    remaining = max(0, limit - analysis_count)
    
    if analysis_count >= limit:
        return {
            "allowed": False, 
            "reason": f"Analiz limitinize ulaştınız ({limit} analiz). Daha fazla analiz için planınızı yükseltin.",
            "remaining": 0,
            "used": analysis_count,
            "limit": limit
        }
    
    return {"allowed": True, "remaining": remaining, "used": analysis_count, "limit": limit}

async def increment_analysis_count(user_id: str):
    """Increment user's analysis count"""
    await db.users.update_one(
        {"user_id": user_id},
        {"$inc": {"analysis_count": 1}}
    )

# Analysis endpoints
@api_router.post("/analysis/check-compliance/{contract_id}")
async def check_compliance(contract_id: str, request: Request):
    """Analyze contract for compliance issues using AI"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    # Get contract
    contract = await db.contracts.find_one(
        {"contract_id": contract_id, "user_id": user.user_id},
        {"_id": 0}
    )
    
    if not contract:
        raise HTTPException(status_code=404, detail="Contract not found")
    
    # Check for existing report (don't count if already analyzed)
    existing_report = await db.compliance_reports.find_one(
        {"contract_id": contract_id},
        {"_id": 0}
    )
    
    if existing_report:
        return existing_report
    
    # Check analysis quota BEFORE running AI analysis
    quota_check = await check_analysis_quota(user.user_id, user.subscription_status)
    if not quota_check["allowed"]:
        raise HTTPException(
            status_code=403, 
            detail={
                "message": quota_check["reason"],
                "upgrade_required": True,
                "current_tier": user.subscription_status,
                "used": quota_check.get("used", 0),
                "limit": quota_check.get("limit", 3)
            }
        )
    
    # Prepare regulations context based on document type
    doc_type = contract.get("document_type", "general")
    
    # Get relevant regulations
    if doc_type in MOCK_REGULATIONS:
        relevant_regs = MOCK_REGULATIONS[doc_type]
    else:
        # For general, use all regulations
        relevant_regs = []
        for category_regs in MOCK_REGULATIONS.values():
            relevant_regs.extend(category_regs)
    
    regulations_text = "\n\n".join([
        f"**{reg['title']}** ({reg['category']})\n{reg['content']}"
        for reg in relevant_regs
    ])
    
    # Determine analysis focus based on document type
    doc_type_labels = {
        "real_estate": "REAL ESTATE (Lease/Rental)",
        "commercial": "COMMERCIAL CONTRACT",
        "employment": "EMPLOYMENT AGREEMENT",
        "nda": "NON-DISCLOSURE AGREEMENT",
        "litigation": "LITIGATION DOCUMENT",
        "general": "LEGAL DOCUMENT"
    }
    
    doc_label = doc_type_labels.get(doc_type, "LEGAL DOCUMENT")
    
    # Use AI to analyze with adaptive expertise
    try:
        llm_key = os.environ.get('EMERGENT_LLM_KEY')
        
        # Adaptive system message
        # Simple, practical contract analysis system
        system_message = """You are a practical contract advisor who explains legal risks in simple, everyday language.

Your job: Find problems in contracts and explain them clearly to non-lawyers.

CRITICAL RULES:
- If you find ANY risks → NEVER say "No issues detected"
- Be consistent - no contradictions
- Use simple language (avoid legal jargon)
- Be specific and practical
- Focus on what could actually go wrong"""
        
        chat = LlmChat(
            api_key=llm_key,
            session_id=f"compliance_{contract_id}",
            system_message=system_message
        ).with_model("openai", "gpt-5.2")
        
        prompt = f"""CONTRACT TEXT:
{contract['text_content'][:4000]}

Analyze this contract and provide results in this EXACT structure:

=== SUMMARY ===
Overall Risk Score: [X]%
Total Risks Found: [number]
Risk Breakdown:
- High Risk: [count]
- Medium Risk: [count]
- Low Risk: [count]

=== DETAILED ANALYSIS ===

For EACH risk found, use this format:

---
RISK #[number]

🔴 Risky Clause:
[Quote the specific problematic clause or describe it clearly]

💥 What Could Go Wrong:
[Explain in simple terms what bad thing could happen because of this clause. Be specific and realistic.]

💡 Suggested Fix:
[Provide a better, safer version of the clause in plain language]

📊 Risk Level: [High / Medium / Low]

---

IMPORTANT:
- If you find risks, provide the detailed analysis
- If you find NO risks at all, write: "No significant risks detected in this contract."
- Do NOT contradict yourself
- Use simple, everyday language
- Be specific about what could go wrong
- Number each risk clearly

Start your analysis now."""
        
        message = UserMessage(text=prompt)
        response = await chat.send_message(message)
        
        # The response is now structured with summary and detailed analysis
        analysis_text = response.strip()
        
        # Try to extract overall risk score from summary
        import re
        risk_score_match = re.search(r'Overall Risk Score:\s*(\d+)%', analysis_text)
        overall_risk_score = int(risk_score_match.group(1)) if risk_score_match else 50
        
        # Try to extract risk counts
        high_risk_match = re.search(r'High Risk:\s*(\d+)', analysis_text)
        medium_risk_match = re.search(r'Medium Risk:\s*(\d+)', analysis_text)
        low_risk_match = re.search(r'Low Risk:\s*(\d+)', analysis_text)
        
        high_count = int(high_risk_match.group(1)) if high_risk_match else 0
        medium_count = int(medium_risk_match.group(1)) if medium_risk_match else 0
        low_count = int(low_risk_match.group(1)) if low_risk_match else 0
        total_risks = high_count + medium_count + low_count
        
        # Create report structure
        report_id = f"report_{uuid.uuid4().hex[:12]}"
        report_doc = {
            "report_id": report_id,
            "contract_id": contract_id,
            "user_id": user.user_id,
            "document_type": doc_type,
            "analysis_date": datetime.now(timezone.utc).isoformat(),
            "analysis_text": analysis_text,
            "compliance_score": max(0, 100 - overall_risk_score),  # Invert risk to compliance
            "overall_risk_score": overall_risk_score,
            "total_risks": total_risks,
            "high_risk_count": high_count,
            "medium_risk_count": medium_count,
            "low_risk_count": low_count,
            "risk_factors": [],
            "missing_clauses": [],
            "financial_obligations": {},
            "recommendations": [],
            "regulations_checked": [reg["id"] for reg in relevant_regs],
            "summary": f"Analysis complete - {total_risks} risk(s) identified" if total_risks > 0 else "No significant risks detected"
        }
        
        await db.compliance_reports.insert_one(report_doc)
        
        # Increment analysis count after successful analysis
        await increment_analysis_count(user.user_id)
        
        # Update contract status
        await db.contracts.update_one(
            {"contract_id": contract_id},
            {"$set": {"status": "analyzed"}}
        )
        
        # Mock email notification
        logger.info(f"[MOCK EMAIL] Sending compliance report to {user.email}")
        
        return report_doc
        
    except Exception as e:
        logger.error(f"Compliance analysis failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

# Subscription endpoints
@api_router.post("/subscriptions/create-checkout")
async def create_subscription_checkout(checkout_request: SubscriptionCheckoutRequest, request: Request):
    """Create Stripe checkout session for subscription"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    try:
        stripe_key = os.environ.get('STRIPE_API_KEY')
        host_url = checkout_request.origin_url
        webhook_url = f"{host_url}/api/webhook/stripe"
        
        stripe_checkout = StripeCheckout(api_key=stripe_key, webhook_url=webhook_url)
        
        success_url = f"{host_url}/subscription?session_id={{{{CHECKOUT_SESSION_ID}}}}"
        cancel_url = f"{host_url}/subscription"
        
        checkout_req = CheckoutSessionRequest(
            amount=49.0,
            currency="usd",
            success_url=success_url,
            cancel_url=cancel_url,
            metadata={
                "user_id": user.user_id,
                "email": user.email,
                "subscription_type": "monthly"
            }
        )
        
        session = await stripe_checkout.create_checkout_session(checkout_req)
        
        # Create payment transaction record
        transaction_doc = {
            "transaction_id": f"txn_{uuid.uuid4().hex[:12]}",
            "user_id": user.user_id,
            "session_id": session.session_id,
            "amount": 49.0,
            "currency": "usd",
            "payment_status": "pending",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.payment_transactions.insert_one(transaction_doc)
        
        return {"checkout_url": session.url, "session_id": session.session_id}
        
    except Exception as e:
        logger.error(f"Stripe checkout failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/subscriptions/status/{session_id}")
async def get_subscription_status(session_id: str, request: Request):
    """Get Stripe checkout session status"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    try:
        stripe_key = os.environ.get('STRIPE_API_KEY')
        stripe_checkout = StripeCheckout(api_key=stripe_key, webhook_url="")
        
        status = await stripe_checkout.get_checkout_status(session_id)
        
        # Update transaction record
        if status.payment_status == "paid":
            # Check if already processed
            existing = await db.payment_transactions.find_one(
                {"session_id": session_id, "payment_status": "paid"},
                {"_id": 0}
            )
            
            if not existing:
                await db.payment_transactions.update_one(
                    {"session_id": session_id},
                    {"$set": {
                        "payment_status": "paid",
                        "paid_at": datetime.now(timezone.utc).isoformat()
                    }}
                )
                
                # Update user subscription
                await db.users.update_one(
                    {"user_id": user.user_id},
                    {"$set": {"subscription_status": "premium"}}
                )
        
        return status
        
    except Exception as e:
        logger.error(f"Status check failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    """Handle Stripe webhooks"""
    try:
        body = await request.body()
        signature = request.headers.get("Stripe-Signature")
        
        stripe_key = os.environ.get('STRIPE_API_KEY')
        stripe_checkout = StripeCheckout(api_key=stripe_key, webhook_url="")
        
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        logger.info(f"Webhook received: {webhook_response.event_type}")
        
        return {"status": "success"}
        
    except Exception as e:
        logger.error(f"Webhook failed: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))

# Notification endpoints
@api_router.get("/notifications/settings")
async def get_notification_settings(request: Request):
    """Get user notification settings"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    settings = await db.notification_settings.find_one(
        {"user_id": user.user_id},
        {"_id": 0}
    )
    
    if not settings:
        settings = {
            "user_id": user.user_id,
            "email_enabled": True,
            "push_enabled": False
        }
    
    return settings

@api_router.post("/notifications/settings")
async def update_notification_settings(settings: NotificationSettings, request: Request):
    """Update notification settings"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    settings.user_id = user.user_id
    
    await db.notification_settings.update_one(
        {"user_id": user.user_id},
        {"$set": settings.model_dump()},
        upsert=True
    )
    
    return {"message": "Settings updated"}

@api_router.post("/notifications/subscribe-push")
async def subscribe_push(subscription: PushSubscription, request: Request):
    """Subscribe to push notifications"""
    session_token = request.cookies.get("session_token")
    authorization = request.headers.get("authorization")
    user = await get_current_user(authorization=authorization, session_token=session_token)
    
    await db.notification_settings.update_one(
        {"user_id": user.user_id},
        {"$set": {
            "push_enabled": True,
            "push_subscription": subscription.model_dump()
        }},
        upsert=True
    )
    
    return {"message": "Push notifications enabled"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
