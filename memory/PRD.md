# ContractGuard AI - Product Requirements Document

## Overview
ContractGuard AI is a Progressive Web App (PWA) for legal compliance analysis, specifically tailored for Real Estate Agents in Turkey. The platform allows users to upload PDF contracts and receive AI-powered risk analysis in simple Turkish language.

## Core Features

### Implemented (Complete)
- [x] **Google Authentication**: Emergent-managed Google Auth integration
- [x] **PDF Upload**: Drag-and-drop PDF contract upload with dashboard
- [x] **AI Risk Analysis**: GPT-5.2 powered analysis with structured output:
  - Summary Box (Risk Score, Total Risks, Breakdown)
  - Risk Details (Risky Clause, What Could Go Wrong, Suggested Fix, Risk Level)
  - Simple Turkish language (non-legal jargon)
- [x] **PWA Features**: Manifest, service worker, "Uygulamayı İndir" button, icons
- [x] **3-Tier Pricing UI**: 
  - Free: ₺0 (3 analyses)
  - Basic: ₺149/month (20 analyses)
  - Pro: ₺299/month (unlimited)
- [x] **Backend Analysis Quotas**: Limits enforced per subscription tier
- [x] **Branding**: Footer shows "Product by Leys Karabaş"
- [x] **Simplified UX**: Real estate agent focused, fast SaaS design

### Pending / Future
- [ ] **Stripe Payment Integration**: Actual checkout sessions for Basic/Pro plans
- [ ] **Email Notifications**: Currently mocked
- [ ] **Push Notifications**: Currently mocked
- [ ] **Side-by-side Document Comparison**: Proposed feature

## Tech Stack
- **Frontend**: React, Tailwind CSS, PWA
- **Backend**: FastAPI, Python
- **Database**: MongoDB
- **Authentication**: Emergent-managed Google Auth
- **AI**: OpenAI GPT-5.2 (via Emergent LLM Key)
- **Payments**: Stripe (test mode)

## Database Schema

### Users Collection
```json
{
  "user_id": "string",
  "email": "string",
  "name": "string",
  "picture": "string",
  "subscription_status": "free|basic|pro",
  "analysis_count": 0,
  "analysis_reset_date": "ISO datetime",
  "created_at": "ISO datetime"
}
```

### Contracts Collection
```json
{
  "contract_id": "string",
  "user_id": "string",
  "filename": "string",
  "upload_date": "ISO datetime",
  "file_size": 0,
  "document_type": "string",
  "status": "pending|uploaded|analyzed",
  "text_content": "string"
}
```

## API Endpoints

### Auth
- `POST /api/auth/session` - Exchange Google session
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Contracts
- `POST /api/contracts/upload` - Upload PDF
- `GET /api/contracts/list` - List user contracts
- `GET /api/contracts/{id}` - Get contract details

### Analysis
- `POST /api/analysis/check-compliance/{contract_id}` - Run AI analysis (quota enforced)
- `GET /api/user/quota` - Get user's analysis quota info

### Subscriptions
- `POST /api/subscriptions/create-checkout` - Create Stripe checkout (test mode)
- `GET /api/subscriptions/status/{session_id}` - Check payment status

## Subscription Tier Limits
| Tier | Price | Analyses | Reset |
|------|-------|----------|-------|
| Free | ₺0 | 3 total | Never |
| Basic | ₺149/mo | 20/month | Monthly |
| Pro | ₺299/mo | Unlimited | N/A |

## Key Files
- `/app/backend/server.py` - Main backend logic
- `/app/frontend/src/pages/Landing.js` - Homepage with pricing
- `/app/frontend/src/pages/Dashboard.js` - User dashboard
- `/app/frontend/src/pages/ContractAnalysis.js` - AI analysis display
- `/app/frontend/src/components/PWAInstallPrompt.js` - PWA install button

## Language
- UI: Turkish (with EN toggle)
- AI Output: Turkish, simple language

## Last Updated
March 27, 2026
