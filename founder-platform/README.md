# FounderHub - Full Stack Platform

A modern web platform connecting founders, investors, students, and mentors to build and fund the next generation of startups.

## 🚀 Features

### For Founders
- **Showcase Projects**: Display your startup with detailed descriptions and team members
- **Share Ideas**: Post and get feedback on early-stage startup ideas
- **Find Co-founders**: Connect with talented individuals to build your team
- **Seek Funding**: Access investor networks and funding opportunities
- **Post Opportunities**: Hire students and professionals for your startup

### For Investors
- **Browse Projects**: Discover investment opportunities across various sectors
- **Evaluate Ideas**: Review and discuss startup concepts
- **Connect with Founders**: Direct communication with project creators
- **Track Portfolio**: Manage your investments and follow portfolio companies

### For Students
- **Find Jobs**: Browse internships and part-time opportunities
- **Build Experience**: Work with innovative startups
- **Network**: Connect with founders and investors
- **Learn**: Gain insights from industry leaders

### Website Pages
1. **Home** - Platform overview with features and latest opportunities
2. **Projects** - Browse featured startups and active projects
3. **Ideas** - Explore and vote on startup concepts
4. **News** - Latest startup trends, funding news, and industry updates
5. **Student Jobs** - Internships and part-time positions
6. **Contact** - Get in touch with us (on home page)

## 📋 Project Structure

```
founder-platform/
├── app/                    # Next.js frontend
│   ├── components/        # Reusable React components
│   │   ├── Navigation.tsx # Left sidebar navigation
│   │   ├── SignupMenu.tsx # Right sidebar signup form
│   │   └── Layout.tsx     # Main layout wrapper
│   ├── pages/             # Page components
│   ├── styles/            # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Tailwind CSS imports
├── backend/               # Node.js Express backend
│   ├── models/            # MongoDB schemas
│   │   ├── User.js       # User model
│   │   ├── Project.js    # Project model
│   │   ├── Idea.js       # Idea model
│   │   ├── Contact.js    # Contact form model
│   │   └── Job.js        # Job posting model
│   ├── routes/            # API endpoints
│   │   ├── auth.js       # Authentication routes
│   │   ├── projects.js   # Project CRUD routes
│   │   ├── ideas.js      # Idea routes
│   │   ├── contact.js    # Contact form routes
│   │   └── jobs.js       # Job posting routes
│   ├── src/
│   │   └── server.js     # Express server setup
│   ├── package.json      # Backend dependencies
│   └── .env.example      # Environment variables template
├── package.json          # Frontend dependencies
├── tsconfig.json         # TypeScript configuration
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── README.md             # This file
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **UI Components**: Custom components with Tailwind

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator

### Database (MongoDB)
- **Collections**:
  - Users: Profile information and authentication
  - Projects: Startup projects and portfolio companies
  - Ideas: Startup ideas with voting and comments
  - Jobs: Job postings and internship opportunities
  - Contacts: Contact form submissions

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or Atlas cloud database)
- Git

### 1. Install Node.js
Download and install from [nodejs.org](https://nodejs.org/)

### 2. Setup Frontend

```bash
cd founder-platform
npm install
```

### 3. Setup Backend

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create `.env.local` in the frontend root:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Create `.env` in the backend directory:
```
MONGODB_URI=mongodb://localhost:27017/founderhub
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
PORT=5000
```

### 5. MongoDB Setup

#### Option A: Local MongoDB
```bash
# Download from https://www.mongodb.com/try/download/community
# Install and start MongoDB
mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Visit [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `MONGODB_URI` in `.env`

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
npm start          # Production
npm run dev        # Development with auto-reload (requires nodemon)
```

Backend runs on: `http://localhost:5000`

### Start Frontend Development Server
```bash
npm run dev
```

Frontend runs on: `http://localhost:3000`

Visit `http://localhost:3000` in your browser to see the application.

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login to account
- `GET /api/auth/:id` - Get user profile
- `PUT /api/auth/:id` - Update user profile

### Projects Endpoints
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Ideas Endpoints
- `GET /api/ideas` - Get all ideas
- `GET /api/ideas/:id` - Get single idea
- `POST /api/ideas` - Create new idea
- `PUT /api/ideas/:id/vote` - Vote on idea
- `POST /api/ideas/:id/comment` - Add comment to idea

### Jobs Endpoints
- `GET /api/jobs` - Get all job postings
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs` - Create new job posting
- `POST /api/jobs/:id/apply` - Apply for job

### Contact Endpoints
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin)
- `PUT /api/contact/:id/read` - Mark message as read

## 🎨 UI Components

### Navigation Component
Left sidebar with:
- Platform branding
- Main navigation tabs
- Student jobs quick link
- Responsive design

### Signup Menu Component
Right sidebar with:
- Quick signup form
- User type selection
- Email validation
- Success/error messages

### Page Layouts
Each page includes:
- Gradient headers with section title
- Content grid/list layouts
- Call-to-action buttons
- Professional styling with Tailwind CSS

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Input validation with express-validator
- CORS protection
- Environment variable configuration

## 📝 Contact & Support

**Email**: contact@founderhub.com  
**Phone**: +1 (555) 123-4567  
**Address**: 123 Innovation Street, Silicon Valley, CA 94025

Social Media:
- Twitter
- LinkedIn
- Instagram

## 🤝 Contributing

We welcome contributions! Please fork the repository and submit pull requests.

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🎯 Future Features

- [ ] Advanced search and filtering
- [ ] Messaging system between users
- [ ] Investment portfolio tracking
- [ ] Blog and article publishing
- [ ] Video testimonials
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Automated email notifications
- [ ] Pitch deck upload and sharing
- [ ] Investor verification system

---

**Built with ❤️ for the startup community**
