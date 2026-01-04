# FounderHub - File Tree & Navigation Map

## 📂 Complete Visual Directory Structure

```
founder-platform/                          # Root project directory
│
├── 📄 .gitignore                         # Git ignore rules
├── 📄 package.json                       # Frontend dependencies
├── 📄 tsconfig.json                      # TypeScript config
├── 📄 next.config.js                     # Next.js config
├── 📄 tailwind.config.js                 # Tailwind CSS config
├── 📄 postcss.config.js                  # PostCSS config
│
├── 📚 DOCUMENTATION (Start here!)
│   ├── 📖 DOCS_INDEX.md                 # ← This file - Complete guide
│   ├── 🚀 QUICKSTART.md                 # ← Installation & setup
│   ├── 📋 PROJECT_SUMMARY.md            # Overview of what you have
│   ├── 📁 PROJECT_STRUCTURE.md          # File organization
│   ├── 📚 README.md                     # Full documentation
│   ├── 💻 DEVELOPMENT_GUIDE.md          # How to code & modify
│   └── ✅ CHECKLIST.md                  # Progress tracking
│
├── 🎨 APP (Frontend - Next.js)
│   │
│   ├── 📄 layout.tsx                    # Root HTML layout
│   ├── 📄 page.tsx                      # Home page (/)
│   ├── 📄 globals.css                   # Global Tailwind styles
│   │
│   ├── 🧩 COMPONENTS (Reusable)
│   │   ├── 📄 Navigation.tsx            # Left sidebar navigation
│   │   ├── 📄 SignupMenu.tsx            # Right signup popup
│   │   └── 📄 Layout.tsx                # Layout wrapper
│   │
│   ├── 📄 projects/page.tsx             # /projects - Browse projects
│   ├── 📄 ideas/page.tsx                # /ideas - Share ideas
│   ├── 📄 news/page.tsx                 # /news - Read news
│   └── 📄 student-jobs/page.tsx         # /student-jobs - Find jobs
│
└── 🔧 BACKEND (Node.js - Express)
    │
    ├── 📄 package.json                  # Backend dependencies
    ├── 📄 .env.example                  # Environment template
    ├── 📖 API_DOCUMENTATION.md          # Complete API reference
    │
    ├── 📁 SRC
    │   └── 📄 server.js                 # Express server & routes
    │
    ├── 📊 MODELS (MongoDB Schemas)
    │   ├── 📄 User.js                   # User profiles & auth
    │   ├── 📄 Project.js                # Startup projects
    │   ├── 📄 Idea.js                   # Community ideas
    │   ├── 📄 Job.js                    # Job postings
    │   └── 📄 Contact.js                # Contact form data
    │
    └── 🔌 ROUTES (API Endpoints)
        ├── 📄 auth.js                   # /api/auth/*
        │   ├── POST /register
        │   ├── POST /login
        │   ├── GET /:id
        │   └── PUT /:id
        │
        ├── 📄 projects.js               # /api/projects/*
        │   ├── GET /
        │   ├── GET /:id
        │   ├── POST /
        │   ├── PUT /:id
        │   └── DELETE /:id
        │
        ├── 📄 ideas.js                  # /api/ideas/*
        │   ├── GET /
        │   ├── GET /:id
        │   ├── POST /
        │   ├── PUT /:id/vote
        │   └── POST /:id/comment
        │
        ├── 📄 jobs.js                   # /api/jobs/*
        │   ├── GET /
        │   ├── GET /:id
        │   ├── POST /
        │   └── POST /:id/apply
        │
        └── 📄 contact.js                # /api/contact/*
            ├── POST /
            ├── GET /
            └── PUT /:id/read
```

---

## 🗺️ Navigation Map

### Frontend Routes (Pages You Can Visit)

```
Home (http://localhost:3000/)
│
├── Home Page (/)
│   ├── Hero Section
│   ├── Features Grid (6 items)
│   ├── Contact Form
│   └── Newsletter Signup
│
├── Projects (/projects)
│   └── Featured Startups Grid (6 items)
│
├── Ideas (/ideas)
│   └── Community Ideas List (6 items)
│
├── News (/news)
│   └── News Articles (6 items)
│
└── Student Jobs (/student-jobs)
    └── Job Listings (6 items)
```

### Backend API Routes (Endpoints)

```
API Base: http://localhost:5000/api/

Authentication Routes
├── POST /auth/register
├── POST /auth/login
├── GET /auth/:userId
└── PUT /auth/:userId

Projects Routes
├── GET /projects
├── GET /projects/:projectId
├── POST /projects
├── PUT /projects/:projectId
└── DELETE /projects/:projectId

Ideas Routes
├── GET /ideas
├── GET /ideas/:ideaId
├── POST /ideas
├── PUT /ideas/:ideaId/vote
└── POST /ideas/:ideaId/comment

Jobs Routes
├── GET /jobs
├── GET /jobs/:jobId
├── POST /jobs
└── POST /jobs/:jobId/apply

Contact Routes
├── POST /contact
├── GET /contact
└── PUT /contact/:messageId/read
```

---

## 📖 Documentation File Guide

### Which File Should I Read?

| Question | Read This |
|----------|-----------|
| How do I get started? | QUICKSTART.md |
| What's in this project? | PROJECT_SUMMARY.md |
| Where are the files? | PROJECT_STRUCTURE.md |
| How do I code? | DEVELOPMENT_GUIDE.md |
| How do I use APIs? | backend/API_DOCUMENTATION.md |
| What's everything? | README.md |
| Am I making progress? | CHECKLIST.md |
| Where do I find stuff? | DOCS_INDEX.md (this file) |

---

## 🎯 File Navigation by Task

### I Want to...

#### 📍 Find a Specific File
1. Check directory structure above ↑
2. Use Ctrl+P in VS Code
3. Type filename
4. Press Enter

#### 📝 Modify Home Page
1. Open: `app/page.tsx`
2. Find section (Hero, Features, Contact)
3. Make changes
4. Save (Ctrl+S)
5. See changes live in browser

#### ➕ Add a New Page
1. Create: `app/newpage/page.tsx`
2. Copy structure from `app/projects/page.tsx`
3. Update Navigation component
4. Add to `app/components/Navigation.tsx`
5. Visit: http://localhost:3000/newpage

#### 🔌 Create New API
1. Create: `backend/models/MyModel.js`
2. Create: `backend/routes/mymodel.js`
3. Mount route in `backend/src/server.js`
4. Test endpoint with Postman
5. Use in frontend with axios

#### 💾 Change Database
1. Edit: `backend/.env`
2. Change: `MONGODB_URI=...`
3. Restart backend server
4. Should connect automatically

#### 🎨 Change Colors
1. Edit: `tailwind.config.js`
2. Or edit color classes in component files
3. Save and see changes immediately

---

## 🔍 Quick File Lookup

### Component Files (Frontend)
| File | Purpose | Location |
|------|---------|----------|
| Navigation.tsx | Left sidebar | app/components/ |
| SignupMenu.tsx | Right popup | app/components/ |
| Layout.tsx | Wrapper | app/components/ |

### Page Files (Frontend)
| File | Route | Location |
|------|-------|----------|
| page.tsx | / (Home) | app/ |
| projects/page.tsx | /projects | app/projects/ |
| ideas/page.tsx | /ideas | app/ideas/ |
| news/page.tsx | /news | app/news/ |
| student-jobs/page.tsx | /student-jobs | app/student-jobs/ |

### Model Files (Backend)
| File | Data Type | Location |
|------|-----------|----------|
| User.js | Users | backend/models/ |
| Project.js | Projects | backend/models/ |
| Idea.js | Ideas | backend/models/ |
| Job.js | Jobs | backend/models/ |
| Contact.js | Contacts | backend/models/ |

### Route Files (Backend)
| File | Endpoints | Location |
|------|-----------|----------|
| auth.js | /auth/* | backend/routes/ |
| projects.js | /projects/* | backend/routes/ |
| ideas.js | /ideas/* | backend/routes/ |
| jobs.js | /jobs/* | backend/routes/ |
| contact.js | /contact/* | backend/routes/ |

### Documentation Files
| File | Purpose |
|------|---------|
| QUICKSTART.md | Getting started |
| PROJECT_SUMMARY.md | Overview |
| PROJECT_STRUCTURE.md | File organization |
| README.md | Full docs |
| DEVELOPMENT_GUIDE.md | Development help |
| API_DOCUMENTATION.md | API reference |
| CHECKLIST.md | Progress tracking |
| DOCS_INDEX.md | This index |

---

## 🚀 Common Paths (Copy-Paste Ready)

### Frontend
```
Home: http://localhost:3000
Projects: http://localhost:3000/projects
Ideas: http://localhost:3000/ideas
News: http://localhost:3000/news
Jobs: http://localhost:3000/student-jobs
```

### Backend
```
Base URL: http://localhost:5000/api
Health: http://localhost:5000/api/health
```

### File Paths (Windows)
```
Project: d:\new002\founder-platform\
Frontend: d:\new002\founder-platform\app\
Backend: d:\new002\founder-platform\backend\
Models: d:\new002\founder-platform\backend\models\
Routes: d:\new002\founder-platform\backend\routes\
```

---

## 📊 Statistics

| Item | Count | Type |
|------|-------|------|
| Frontend Pages | 5 | Routes |
| Components | 3 | Reusable |
| API Endpoints | 20+ | Routes |
| Database Models | 5 | Collections |
| Documentation Files | 8 | Markdown |
| Config Files | 4 | JSON/JS |
| Total Files | 40+ | Various |

---

## 🔐 Important Files

### Must Exist (Before Running)
- ✅ `package.json` (frontend)
- ✅ `backend/package.json` (backend)
- ✅ `.env.local` (frontend - create)
- ✅ `backend/.env` (backend - create)

### Must Update (Before Production)
- ⚠️ `.env` - Change JWT_SECRET
- ⚠️ Contact details - Update email/phone
- ⚠️ Company name - Search & replace

### Must Keep Secret
- 🔐 `JWT_SECRET` in `.env`
- 🔐 Database passwords
- 🔐 API keys (future)

---

## 🎨 File Naming Conventions

### Frontend
```
components/ComponentName.tsx        # PascalCase
pages/pageName/page.tsx            # kebab-case folder, page.tsx file
styles/style-name.css              # kebab-case
utils/utilityName.ts               # camelCase
```

### Backend
```
models/ModelName.js                # PascalCase
routes/routeName.js                # camelCase
src/server.js                      # camelCase
middleware/middlewareName.js       # camelCase
```

---

## ⚡ Terminal Commands Quick Reference

### Frontend
```bash
cd d:\new002\founder-platform
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Run production build
```

### Backend
```bash
cd d:\new002\founder-platform\backend
npm install          # Install dependencies
npm start            # Start server (nodemon)
npm run dev          # Development mode
```

### Git
```bash
git init             # Initialize repo
git add .            # Stage all files
git commit -m "msg"  # Commit
git push             # Push to remote
```

---

## 🔗 Quick Links

### Local Development
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API Base: http://localhost:5000/api

### External Resources
- Node.js: https://nodejs.org/
- MongoDB: https://www.mongodb.com/
- Next.js Docs: https://nextjs.org/docs
- Express Docs: https://expressjs.com/
- Tailwind Docs: https://tailwindcss.com/

### Deployment
- Frontend: Vercel (vercel.com)
- Backend: Railway or Heroku
- Database: MongoDB Atlas

---

## ✨ Getting Help

### Step 1: Check Documentation
1. This file (DOCS_INDEX.md)
2. Relevant doc file
3. Code comments

### Step 2: Search Code
1. Ctrl+Shift+F (Find in Files)
2. Search for function/variable
3. Review usage examples

### Step 3: Debug
1. Browser: F12 → Console
2. Terminal: Check error output
3. Network: Check API calls

### Step 4: Research
1. Google the error
2. Stack Overflow
3. GitHub Issues
4. Official docs

---

## 📋 File Size Reference

| File | Lines | Size |
|------|-------|------|
| page.tsx (Home) | 150 | ~5 KB |
| Navigation.tsx | 50 | ~2 KB |
| SignupMenu.tsx | 100 | ~3 KB |
| server.js | 50 | ~2 KB |
| auth.js | 150 | ~5 KB |
| projects.js | 100 | ~4 KB |

Total: ~2000+ lines of code across all files

---

## 🎯 Implementation Checklist

- [ ] Read DOCS_INDEX.md (this file)
- [ ] Read QUICKSTART.md
- [ ] Install Node.js
- [ ] Install dependencies
- [ ] Configure .env files
- [ ] Start both servers
- [ ] Open in browser
- [ ] Test all pages
- [ ] Customize content
- [ ] Deploy to production

---

## 📞 Support

For questions about:
- **Setup**: See QUICKSTART.md
- **Code**: See DEVELOPMENT_GUIDE.md
- **APIs**: See API_DOCUMENTATION.md
- **Structure**: See PROJECT_STRUCTURE.md
- **General**: See README.md

---

## 🎊 You're All Set!

You now have:
✅ Complete file structure  
✅ Full documentation  
✅ Navigation maps  
✅ Quick reference  
✅ Everything you need!

**Next step: Read QUICKSTART.md and get started! 🚀**

---

**Version**: 1.0  
**Last Updated**: January 2024  
**Status**: ✅ Complete & Ready
