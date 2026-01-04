# Project Structure Overview

## Complete Directory Tree

```
founder-platform/
│
├── 📄 package.json                    # Frontend dependencies
├── 📄 tsconfig.json                   # TypeScript configuration
├── 📄 next.config.js                  # Next.js configuration
├── 📄 tailwind.config.js              # Tailwind CSS setup
├── 📄 postcss.config.js               # PostCSS configuration
├── 📄 .gitignore                      # Git ignore rules
│
├── 📄 README.md                       # Full documentation
├── 📄 QUICKSTART.md                   # Quick start guide (THIS FILE)
│
├── 📁 app/                            # Next.js App Router (Frontend)
│   ├── 📄 layout.tsx                  # Root HTML layout
│   ├── 📄 page.tsx                    # Home page component
│   ├── 📄 globals.css                 # Global styles & Tailwind imports
│   │
│   ├── 📁 components/                 # Reusable React components
│   │   ├── 📄 Navigation.tsx          # Left sidebar navigation
│   │   ├── 📄 SignupMenu.tsx          # Right sidebar signup form
│   │   └── 📄 Layout.tsx              # Main layout wrapper
│   │
│   ├── 📁 projects/                   # Projects page
│   │   └── 📄 page.tsx                # Projects grid page
│   │
│   ├── 📁 ideas/                      # Ideas page
│   │   └── 📄 page.tsx                # Ideas list page
│   │
│   ├── 📁 news/                       # News page
│   │   └── 📄 page.tsx                # News articles page
│   │
│   └── 📁 student-jobs/               # Student jobs page
│       └── 📄 page.tsx                # Job listings page
│
└── 📁 backend/                        # Node.js/Express Backend
    ├── 📄 package.json                # Backend dependencies
    ├── 📄 .env.example                # Environment variables template
    ├── 📄 API_DOCUMENTATION.md        # Complete API docs
    │
    ├── 📁 src/                        # Source code
    │   └── 📄 server.js               # Express server entry point
    │
    ├── 📁 models/                     # MongoDB Schemas
    │   ├── 📄 User.js                 # User schema
    │   ├── 📄 Project.js              # Project schema
    │   ├── 📄 Idea.js                 # Idea schema
    │   ├── 📄 Contact.js              # Contact form schema
    │   └── 📄 Job.js                  # Job posting schema
    │
    └── 📁 routes/                     # API Route Handlers
        ├── 📄 auth.js                 # Authentication (register/login)
        ├── 📄 projects.js             # Project CRUD operations
        ├── 📄 ideas.js                # Idea voting & comments
        ├── 📄 contact.js              # Contact form submissions
        └── 📄 jobs.js                 # Job posting & applications
```

## File Descriptions

### Frontend Files

#### Root Configuration
- **package.json**: Lists all frontend dependencies (React, Next.js, Tailwind, Axios)
- **tsconfig.json**: TypeScript compiler configuration
- **next.config.js**: Next.js customization and API proxy settings
- **tailwind.config.js**: Tailwind CSS theme and content paths
- **postcss.config.js**: PostCSS plugins for CSS processing

#### App Directory (pages and components)
- **app/layout.tsx**: Root HTML document with head/body setup
- **app/page.tsx**: Home page with hero, features, and contact form
- **app/globals.css**: Global styles and Tailwind directives
- **app/components/Navigation.tsx**: Left sidebar with main navigation
- **app/components/SignupMenu.tsx**: Right sidebar with signup form
- **app/components/Layout.tsx**: Wrapper for consistent layout

#### Page Components
- **app/projects/page.tsx**: Displays 6 featured startup projects
- **app/ideas/page.tsx**: Shows startup ideas with voting system
- **app/news/page.tsx**: Latest news articles and updates
- **app/student-jobs/page.tsx**: Job postings for students

### Backend Files

#### Server Configuration
- **backend/package.json**: Backend dependencies (Express, MongoDB, JWT, bcryptjs)
- **backend/.env.example**: Template for environment variables
- **backend/src/server.js**: Express server initialization and route mounting

#### Database Models
- **backend/models/User.js**: User profile with auth fields
  - Fields: name, email, password, userType, bio, skills, location, website, social links
  
- **backend/models/Project.js**: Startup projects
  - Fields: title, description, founder, status, funding info, team members
  
- **backend/models/Idea.js**: Startup ideas with community features
  - Fields: title, description, founder, votes, comments
  
- **backend/models/Contact.js**: Contact form submissions
  - Fields: name, email, subject, message, status
  
- **backend/models/Job.js**: Job postings
  - Fields: title, company, type, location, stipend, applicants

#### API Routes
- **backend/routes/auth.js**:
  - POST /register - User registration
  - POST /login - User login
  - GET /:id - Get user profile
  - PUT /:id - Update profile

- **backend/routes/projects.js**:
  - GET / - List all projects
  - POST / - Create project
  - PUT /:id - Update project
  - DELETE /:id - Delete project

- **backend/routes/ideas.js**:
  - GET / - List ideas
  - POST / - Create idea
  - PUT /:id/vote - Vote on idea
  - POST /:id/comment - Add comment

- **backend/routes/contact.js**:
  - POST / - Submit contact form
  - GET / - Get messages (admin)
  - PUT /:id/read - Mark as read

- **backend/routes/jobs.js**:
  - GET / - List jobs
  - POST / - Create job
  - POST /:id/apply - Apply for job

## Technology Stack Details

### Frontend Technologies
- **React 18**: UI framework
- **Next.js 14**: Full-stack React framework with SSR
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API calls

### Backend Technologies
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: Authentication tokens
- **bcryptjs**: Password hashing
- **express-validator**: Input validation

## Component Hierarchy

```
RootLayout (app/layout.tsx)
└── App Routes
    ├── Home Page (app/page.tsx)
    │   ├── Navigation
    │   ├── SignupMenu
    │   ├── Hero Section
    │   ├── Features Grid
    │   ├── Contact Form
    │   └── Footer
    │
    ├── Projects Page (app/projects/page.tsx)
    │   ├── Navigation
    │   ├── SignupMenu
    │   ├── Header
    │   └── Projects Grid
    │
    ├── Ideas Page (app/ideas/page.tsx)
    │   ├── Navigation
    │   ├── SignupMenu
    │   ├── Header
    │   └── Ideas List
    │
    ├── News Page (app/news/page.tsx)
    │   ├── Navigation
    │   ├── SignupMenu
    │   ├── Header
    │   ├── Articles List
    │   └── Newsletter Form
    │
    └── Student Jobs Page (app/student-jobs/page.tsx)
        ├── Navigation
        ├── SignupMenu
        ├── Header
        └── Jobs Grid
```

## Data Flow

### Authentication Flow
```
User Registration/Login
    ↓
Frontend (SignupMenu) → POST /api/auth/register
    ↓
Backend (auth.js) → Validate → Hash Password → MongoDB
    ↓
JWT Token → Frontend → localStorage
    ↓
Authenticated Requests (with JWT header)
```

### Project Display Flow
```
User visits Projects Page
    ↓
Frontend fetches: GET /api/projects
    ↓
Backend (projects.js) → Query MongoDB
    ↓
Return populated data with founder info
    ↓
Frontend renders Projects Grid
```

## Key Features by Page

### Home Page
- Hero section with CTA buttons
- 6 feature cards explaining platform
- Contact form with all contact details
- Newsletter signup section

### Projects Page
- Grid display of featured startups
- Project cards with category badges
- Status indicators (Seed, Series A, etc.)
- "Learn More" action buttons

### Ideas Page
- List of startup ideas
- Vote counter for each idea
- Comments section
- Idea submission CTA

### News Page
- Blog-style article cards
- Category badges with colors
- Author information
- Newsletter subscription form

### Student Jobs Page
- Job cards with details
- Job type badges (Internship, Part-time)
- Location and stipend info
- Apply now buttons

## Styling Approach

- **Color Scheme**: Blues, greens, purples, oranges for different sections
- **Typography**: Clean sans-serif fonts
- **Spacing**: Consistent padding and margins with Tailwind
- **Responsiveness**: Mobile-first design with Tailwind breakpoints
- **Interactive Elements**: Hover effects, transitions, gradients

---

For more details, see README.md or QUICKSTART.md
