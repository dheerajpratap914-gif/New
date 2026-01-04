# Development Guide

## Getting Started with Development

This guide will help you understand the codebase and make modifications.

## 📚 Understanding the Architecture

### Frontend Architecture (Next.js)

The frontend uses **App Router** (Next.js 13+) which means:
- **Routing** is file-based in the `app/` directory
- **Components** in `app/page.tsx` are Server Components by default
- Add `'use client'` at the top to make it a Client Component
- Pages automatically become routes (e.g., `app/projects/page.tsx` → `/projects`)

### Backend Architecture (Express)

The backend uses a simple MVC-like pattern:
- **Models** (`models/`) - MongoDB schemas
- **Routes** (`routes/`) - API endpoints
- **Server** (`src/server.js`) - Express app setup and route mounting

## 🔄 How Data Flows

### Example: Creating a Project

1. **User Action** (Frontend)
   ```typescript
   // User clicks "Create Project" button
   // Form is filled and submitted
   ```

2. **API Request** (Frontend)
   ```typescript
   axios.post('/api/projects', {
     title: 'My Startup',
     description: 'Description...',
     founder: userId
   })
   ```

3. **Route Handler** (Backend)
   ```javascript
   // backend/routes/projects.js
   router.post('/', async (req, res) => {
     // Validates request
     // Creates document in MongoDB
     // Returns response
   })
   ```

4. **Database** (MongoDB)
   ```javascript
   // Stores project document
   // Returns saved object with _id
   ```

5. **Response** (Frontend)
   ```typescript
   // Receives response
   // Updates local state
   // Re-renders component
   ```

## 🛠️ Common Development Tasks

### 1. Adding a New Page

**Step 1**: Create the page component
```typescript
// app/new-page/page.tsx
'use client';

import Navigation from '../components/Navigation';
import SignupMenu from '../components/SignupMenu';

export default function NewPage() {
  return (
    <>
      <Navigation />
      <SignupMenu />
      <main className="ml-64">
        <h1>My New Page</h1>
      </main>
    </>
  );
}
```

**Step 2**: Add navigation link
```typescript
// app/components/Navigation.tsx
const navItems = [
  { label: 'Home', href: '/' },
  { label: 'New Page', href: '/new-page' }, // Add this
];
```

### 2. Adding a New Database Model

**Step 1**: Create the schema
```javascript
// backend/models/NewModel.js
const mongoose = require('mongoose');

const newModelSchema = new mongoose.Schema({
  name: String,
  email: String,
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('NewModel', newModelSchema);
```

**Step 2**: Create the routes
```javascript
// backend/routes/newmodel.js
const express = require('express');
const NewModel = require('../models/NewModel');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const items = await NewModel.find();
    res.json(items);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.post('/', async (req, res) => {
  try {
    const item = new NewModel(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
```

**Step 3**: Mount the routes
```javascript
// backend/src/server.js
app.use('/api/newmodel', require('./routes/newmodel'));
```

### 3. Fetching Data from Frontend

```typescript
// app/components/MyComponent.tsx
'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

export default function MyComponent() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/api/projects');
        setData(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {data.map(item => (
        <div key={item._id}>{item.title}</div>
      ))}
    </div>
  );
}
```

### 4. Styling Components

Using Tailwind CSS utility classes:

```typescript
<div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-12">
  <h1 className="text-4xl font-bold mb-4">My Section</h1>
  <p className="text-lg text-blue-100">Description text</p>
</div>
```

Tailwind shortcuts:
- `bg-blue-600` - Blue background
- `text-white` - White text
- `py-12` - Padding top and bottom
- `px-12` - Padding left and right
- `mb-4` - Margin bottom
- `rounded-lg` - Border radius
- `hover:bg-blue-700` - Hover effect
- `transition` - Smooth animations
- `grid grid-cols-3` - 3-column grid
- `flex gap-4` - Flexbox with gap

### 5. Form Handling

```typescript
'use client';

import { useState } from 'react';
import axios from 'axios';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/contact', formData);
      setFormData({ email: '', message: '' });
      alert('Message sent!');
    } catch (error) {
      alert('Error sending message');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Your email"
        required
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        placeholder="Your message"
        required
      />
      <button type="submit">Send</button>
    </form>
  );
}
```

## 🐛 Debugging

### Frontend Debugging

1. **Browser Console**:
   - Press F12 to open DevTools
   - Check Console tab for errors
   - Check Network tab to see API calls

2. **Next.js Debug Mode**:
   ```powershell
   DEBUG=* npm run dev
   ```

3. **Console Logs**:
   ```typescript
   console.log('Debug message:', variable);
   console.error('Error:', error);
   ```

### Backend Debugging

1. **Terminal Logs**:
   ```javascript
   console.log('Debug:', data);
   console.error('Error:', error);
   ```

2. **Error Handling**:
   ```javascript
   router.get('/', async (req, res) => {
     try {
       // Code here
     } catch (err) {
       console.error(err.message);
       res.status(500).send('Server error');
     }
   });
   ```

3. **MongoDB Queries**:
   ```javascript
   const items = await Model.find();
   console.log('Found items:', items);
   ```

## 📝 Code Style Guide

### TypeScript (Frontend)

```typescript
// Always type function parameters and returns
export default function MyComponent(props: MyProps): JSX.Element {
  // Use interfaces for props
  interface MyProps {
    title: string;
    count: number;
  }

  return <div>{props.title}</div>;
}

// Use 'as const' for arrays
const items = ['Home', 'Projects'] as const;
```

### JavaScript (Backend)

```javascript
// Use arrow functions
const handler = async (req, res) => {
  try {
    // Use async/await
    const data = await Model.find();
    res.json(data);
  } catch (err) {
    // Always handle errors
    res.status(500).json({ error: err.message });
  }
};

// Always use const for immutability
const config = { port: 5000 };
```

## 🔐 Authentication Flow

### How JWT Works

1. **User Registers/Logs In**:
   ```javascript
   // Backend creates JWT token
   const token = jwt.sign(
     { user: { id: user.id } },
     process.env.JWT_SECRET,
     { expiresIn: '7d' }
   );
   ```

2. **Frontend Stores Token**:
   ```typescript
   localStorage.setItem('token', token);
   ```

3. **Frontend Sends Token with Requests**:
   ```typescript
   axios.get('/api/protected', {
     headers: { Authorization: `Bearer ${token}` }
   });
   ```

4. **Backend Verifies Token**:
   ```javascript
   const token = req.headers.authorization?.split(' ')[1];
   const decoded = jwt.verify(token, process.env.JWT_SECRET);
   ```

## 🚀 Performance Tips

1. **Frontend**:
   - Use `useCallback` for function optimization
   - Use `useMemo` for expensive calculations
   - Lazy load components with `dynamic()`
   - Optimize images with `<Image/>` component

2. **Backend**:
   - Add database indexes for frequently queried fields
   - Use pagination for large datasets
   - Cache frequently accessed data
   - Compress API responses

3. **Database**:
   - Create indexes on frequently searched fields
   - Remove unused data regularly
   - Monitor query performance
   - Use aggregation for complex queries

## 📦 Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_NAME=FounderHub
```

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/founderhub
JWT_SECRET=your_secret_key
NODE_ENV=development
PORT=5000
CORS_ORIGIN=http://localhost:3000
```

## 🧪 Testing (Future Addition)

Example test structure:

```javascript
// backend/routes/__tests__/projects.test.js
const request = require('supertest');
const app = require('../../src/server');

describe('Projects API', () => {
  it('should get all projects', async () => {
    const res = await request(app).get('/api/projects');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
```

## 🔗 Useful Links

- **Next.js Docs**: https://nextjs.org/docs
- **Express Docs**: https://expressjs.com/
- **MongoDB Docs**: https://docs.mongodb.com/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/

## 📞 Common Issues & Solutions

### Issue: CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**: Ensure backend has CORS enabled and frontend API URL is correct

### Issue: MongoDB Connection Error
```
MongooseServerSelectionError: connect ECONNREFUSED
```
**Solution**: Ensure MongoDB is running and connection string is correct

### Issue: 404 Not Found on Page
**Solution**: Check route file exists (e.g., `app/mypage/page.tsx` for `/mypage`)

### Issue: State Not Updating
**Solution**: Use `setState` for updates, not direct mutations:
```typescript
// Wrong
state.items.push(newItem);

// Correct
setState([...state, newItem]);
```

## ✨ Best Practices

1. **Always validate user input** - Use express-validator
2. **Use try-catch blocks** - Handle errors gracefully
3. **Keep components small** - Single responsibility principle
4. **Use semantic HTML** - For accessibility
5. **Comment complex logic** - Help future developers
6. **Test before deploying** - Verify changes work
7. **Use environment variables** - Never hardcode secrets
8. **Follow naming conventions** - camelCase for variables, PascalCase for components

---

Happy coding! 🎉
