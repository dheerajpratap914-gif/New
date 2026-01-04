# FounderHub - Quick Start Guide

## 🎯 What You Have

A complete full-stack web platform with:
- ✅ **Frontend**: Next.js 14 with TypeScript and Tailwind CSS
- ✅ **Backend**: Node.js Express API with MongoDB support
- ✅ **Database**: MongoDB schemas for Users, Projects, Ideas, Jobs, Contacts
- ✅ **5 Main Pages**: Home, Projects, Ideas, News, Student Jobs
- ✅ **Navigation**: Left sidebar + Right signup menu
- ✅ **Contact Form**: On home page with all contact details
- ✅ **Professional UI**: Gradient designs, cards, responsive layout

## 📂 Project Location
```
d:\new002\founder-platform\
```

## 🔧 Installation Steps

### Step 1: Install Node.js (if not already installed)
1. Visit https://nodejs.org/
2. Download LTS version
3. Run installer and follow steps
4. Restart your computer

### Step 2: Install Frontend Dependencies
```powershell
cd d:\new002\founder-platform
npm install
```

### Step 3: Install Backend Dependencies
```powershell
cd d:\new002\founder-platform\backend
npm install
```

### Step 4: Setup MongoDB

#### Option A: Local MongoDB (Recommended for development)
1. Download from: https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB will auto-start
4. Verify by opening: `mongodb://localhost:27017` in browser

#### Option B: MongoDB Atlas (Cloud - Recommended for production)
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Copy connection string and save it

### Step 5: Configure Environment Variables

#### Frontend - Create file: `d:\new002\founder-platform\.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

#### Backend - Create file: `d:\new002\founder-platform\backend\.env`
```
MONGODB_URI=mongodb://localhost:27017/founderhub
JWT_SECRET=your_super_secret_key_123_change_this_in_production
NODE_ENV=development
PORT=5000
```

If using MongoDB Atlas, replace MONGODB_URI with your connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/founderhub?retryWrites=true&w=majority
```

## 🚀 Running the Application

### Terminal 1: Start Backend Server
```powershell
cd d:\new002\founder-platform\backend
npm start
```
✅ You should see: `Server running on port 5000`

### Terminal 2: Start Frontend Development Server
```powershell
cd d:\new002\founder-platform
npm run dev
```
✅ You should see: `ready - started server on 0.0.0.0:3000`

### Open in Browser
Visit: http://localhost:3000

## 📱 Application Features

### Navigation (Left Sidebar)
- 🏠 **Home** - Platform overview
- 📊 **Projects** - Browse featured startups
- 💡 **Ideas** - Share and vote on ideas
- 📰 **News** - Latest startup news
- 🎓 **Student Jobs** - Internships and part-time work

### Signup Menu (Right Side)
- Click "Get Started" button
- Enter name, email, and user type
- Select: Founder, Investor, Student, or Mentor

### Home Page Sections
1. **Hero Section** - Main pitch
2. **Features** - 6 key offerings
3. **Call to Action** - Sign up buttons
4. **Contact Form** - Full contact information

## 🗄️ Database Models

### Users
- Name, email, password
- Profile bio, location, website
- Skills, interests
- Social links (Twitter, LinkedIn, GitHub)

### Projects
- Title, description, category
- Founder reference
- Status (Idea to Series B)
- Funding goal and raised
- Team members list

### Ideas
- Title, description
- Founder, stage, category
- Voting system
- Comments section

### Jobs
- Title, company, description
- Type, location, stipend
- Applicants list
- Posted by reference

### Contacts
- Name, email, subject, message
- Status tracking (new/read/replied)

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/:id` - Get profile
- `PUT /api/auth/:id` - Update profile

### Projects
- `GET /api/projects` - List all
- `POST /api/projects` - Create
- `PUT /api/projects/:id` - Update
- `DELETE /api/projects/:id` - Delete

### Ideas
- `GET /api/ideas` - List all
- `POST /api/ideas` - Create
- `PUT /api/ideas/:id/vote` - Vote
- `POST /api/ideas/:id/comment` - Add comment

### Jobs
- `GET /api/jobs` - List all
- `POST /api/jobs` - Create
- `POST /api/jobs/:id/apply` - Apply

### Contact
- `POST /api/contact` - Submit form

See `backend/API_DOCUMENTATION.md` for full details

## 🎨 Customization

### Update Contact Information
Edit: `app/page.tsx` - Search for "Contact Section"

Replace:
```
- Email: contact@founderhub.com
- Phone: +1 (555) 123-4567
- Address: 123 Innovation Street, Silicon Valley, CA 94025
```

### Update Company Name
Search for "FounderHub" and replace globally

### Update Colors
Edit: `tailwind.config.js` for primary colors
Edit: individual component files for specific colors

### Add More Features
- Create new page in `app/[name]/page.tsx`
- Add navigation item in `app/components/Navigation.tsx`
- Create backend routes in `backend/routes/`
- Define MongoDB schemas in `backend/models/`

## 🐛 Troubleshooting

### Port 3000/5000 Already in Use
```powershell
# Find and kill process on port
Get-Process | Where-Object {$_.Port -eq 3000}
# Or specify different port:
PORT=3001 npm run dev
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify database name matches

### Node Modules Issues
```powershell
# Delete and reinstall
rm -r node_modules package-lock.json
npm install
```

### CORS Errors
- Ensure backend server is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`

## 📚 Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Express Docs**: https://expressjs.com/
- **MongoDB Docs**: https://docs.mongodb.com/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs/

## 🚀 Deployment

### Frontend (Vercel - Easiest for Next.js)
1. Push code to GitHub
2. Go to vercel.com
3. Connect GitHub repo
4. Deploy (takes 2 minutes)

### Backend (Heroku/Railway/Render)
1. Create account on hosting platform
2. Connect GitHub repo
3. Set environment variables
4. Deploy

### Database (MongoDB Atlas)
Already set up if using cloud option

## 📞 Support

For issues or questions:
- Check `README.md` for full documentation
- Check `backend/API_DOCUMENTATION.md` for API details
- Review component code in `app/components/`

## ✨ Next Steps

1. ✅ Install dependencies
2. ✅ Configure environment variables
3. ✅ Start both servers
4. ✅ Test the application
5. ✅ Customize with your information
6. ✅ Deploy to production

---

**Congratulations! Your FounderHub platform is ready to go! 🎉**
