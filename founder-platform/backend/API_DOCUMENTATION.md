# Backend API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

Most endpoints require JWT authentication via `Authorization` header:
```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### Auth Routes (`/auth`)

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "userType": "founder"
}

Response: 201 Created
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "userType": "founder"
  }
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { ... }
}
```

#### Get User Profile
```
GET /auth/{userId}

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "userType": "founder",
  "bio": "Passionate entrepreneur",
  "location": "San Francisco, CA",
  "website": "https://johndoe.com",
  "skills": ["JavaScript", "React", "NodeJS"],
  "socialLinks": {
    "twitter": "johndoe",
    "linkedin": "johndoe",
    "github": "johndoe"
  },
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Update User Profile
```
PUT /auth/{userId}
Content-Type: application/json

{
  "bio": "Updated bio",
  "location": "New York, NY",
  "skills": ["JavaScript", "React", "NodeJS", "Python"]
}

Response: 200 OK
{ ... updated user object ... }
```

### Projects Routes (`/projects`)

#### Get All Projects
```
GET /projects

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "AI Analytics Dashboard",
    "description": "Real-time analytics with ML",
    "category": "AI/ML",
    "founder": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "status": "Series A",
    "fundingGoal": 500000,
    "fundingRaised": 250000,
    "website": "https://example.com",
    "github": "https://github.com/example",
    "teamMembers": [],
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Get Single Project
```
GET /projects/{projectId}

Response: 200 OK
{ ... project object ... }
```

#### Create Project
```
POST /projects
Content-Type: application/json

{
  "title": "New Startup",
  "description": "Description of the project",
  "category": "FinTech",
  "founder": "507f1f77bcf86cd799439011",
  "status": "Idea",
  "website": "https://example.com",
  "fundingGoal": 1000000
}

Response: 201 Created
{ ... created project object ... }
```

#### Update Project
```
PUT /projects/{projectId}
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "Series A"
}

Response: 200 OK
{ ... updated project object ... }
```

#### Delete Project
```
DELETE /projects/{projectId}

Response: 200 OK
{ "msg": "Project removed" }
```

### Ideas Routes (`/ideas`)

#### Get All Ideas
```
GET /ideas

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "title": "AI Personal Finance Coach",
    "description": "AI-powered financial management",
    "founder": { ... },
    "stage": "Idea",
    "category": "FinTech",
    "votes": 342,
    "comments": [
      {
        "_id": "507f1f77bcf86cd799439014",
        "user": { "name": "User Name" },
        "text": "Great idea!",
        "createdAt": "2024-01-02T00:00:00.000Z"
      }
    ],
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Create Idea
```
POST /ideas
Content-Type: application/json

{
  "title": "New Idea",
  "description": "Detailed description",
  "founder": "507f1f77bcf86cd799439011",
  "stage": "Idea",
  "category": "FinTech"
}

Response: 201 Created
{ ... created idea object ... }
```

#### Vote on Idea
```
PUT /ideas/{ideaId}/vote

Response: 200 OK
{ ... idea object with incremented votes ... }
```

#### Add Comment to Idea
```
POST /ideas/{ideaId}/comment
Content-Type: application/json

{
  "text": "Great idea, how would you monetize it?",
  "userId": "507f1f77bcf86cd799439011"
}

Response: 200 OK
{ ... idea object with new comment ... }
```

### Jobs Routes (`/jobs`)

#### Get All Jobs
```
GET /jobs

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439015",
    "title": "Full-Stack Developer",
    "company": "TechStartup Inc",
    "description": "Join our growing team",
    "type": "Internship",
    "location": "Remote",
    "stipend": "$2,000/month",
    "postedBy": { ... },
    "applicants": [],
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Create Job Posting
```
POST /jobs
Content-Type: application/json

{
  "title": "Senior Developer",
  "company": "Your Company",
  "description": "We're hiring...",
  "type": "Full-time",
  "location": "San Francisco, CA",
  "stipend": "$120,000/year",
  "postedBy": "507f1f77bcf86cd799439011"
}

Response: 201 Created
{ ... created job object ... }
```

#### Apply for Job
```
POST /jobs/{jobId}/apply
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439011"
}

Response: 200 OK
{ ... job object with new applicant ... }
```

### Contact Routes (`/contact`)

#### Submit Contact Form
```
POST /contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Partnership Inquiry",
  "message": "I'm interested in partnering with FounderHub..."
}

Response: 201 Created
{
  "msg": "Message sent successfully",
  "contact": {
    "_id": "507f1f77bcf86cd799439016",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Partnership Inquiry",
    "message": "I'm interested in partnering...",
    "status": "new",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Error Responses

All error responses follow this format:
```
{
  "msg": "Error message description",
  "errors": [ ... validation errors ... ]
}
```

Common HTTP Status Codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

## Environment Variables

Create a `.env` file in the backend directory:

```
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/founderhub

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Server Configuration
NODE_ENV=development
PORT=5000
```

## Testing with Postman/cURL

Example cURL request:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "userType": "founder"
  }'
```

---
Last Updated: January 2024
