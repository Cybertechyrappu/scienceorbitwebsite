# Firebase Integration - Quick Start Guide

## ✅ Firebase Successfully Integrated!

Your Science Orbit website is now connected to Firebase with:
- ✅ Authentication (Email/Password)
- ✅ Firestore Database
- ✅ Cloud Storage
- ✅ Admin Dashboard

## 📁 What Was Created

### Firebase Configuration
- `.env` - Your Firebase credentials (never commit this!)
- `src/utils/firebase/config.ts` - Firebase initialization
- `src/utils/firebase/auth.ts` - Authentication functions
- `src/utils/firebase/database.ts` - Database operations

### Pages
- `/login` - Login page with Firebase auth
- `/register` - Registration page with Firestore user creation
- `/admin` - Admin dashboard to manage database

## 🚀 How to Use

### 1. Test Registration
1. Start dev server: `npm run dev`
2. Go to `http://localhost:4321/register`
3. Select a role (e.g., Normal User)
4. Fill in the form and submit
5. User will be created in Firebase Auth AND Firestore

### 2. Test Login
1. Go to `http://localhost:4321/login`
2. Enter your credentials
3. You'll be redirected to `/admin` dashboard

### 3. Use Admin Dashboard
1. After login, you'll see the admin page
2. Select a collection: Users, Posts, Campuses, Achievements, Notifications
3. Fill in the form with your data
4. Click "Add to Database"
5. See recent entries on the right side

## 📊 Collections Available

### Users
- fullName, email, role, campusCode
- Auto-created when users register

### Posts (Orbits)
- title, description, authorId, category, tags, mediaUrl
- Research posts and articles

### Campuses
- name, location, score
- University/campus locations

### Achievements
- userId, title, description
- User accomplishments

### Notifications
- userId, message
- User notifications

## 🔥 Firebase Console

View your data at: https://console.firebase.google.com/project/science-orbit-4f209

- **Authentication** → Users tab: See registered users
- **Firestore Database**: See all collections and documents
- **Storage**: For file uploads (ready to use)

## 🛠️ Available Functions

### Auth Functions (`src/utils/firebase/auth.ts`)
```typescript
signup(email, password, role, fullName?, campusCode?)
login(email, password, role)
logout()
getCurrentUser()
onAuthStateChanged(callback)
```

### Database Functions (`src/utils/firebase/database.ts`)
```typescript
createPost(data)
getPosts()
getUsers()
createCampus(data)
getCampuses()
createAchievement(data)
getAchievements()
createNotification(data)
getUserNotifications(userId)
addToCollection(collectionName, data)  // Generic
getFromCollection(collectionName)      // Generic
```

## 🔒 Security Note

Currently in **test mode** (open access). Before going live:
1. Update Firestore Security Rules
2. Enable email verification in Firebase Console
3. Add reCAPTCHA for registration (optional)

## 🎯 Next Steps

1. Add more fields to admin forms as needed
2. Create edit/delete functionality
3. Add user profile management
4. Implement file uploads with Firebase Storage
5. Add real-time listeners for live updates

## 🐛 Troubleshooting

**Error: "User not found"**
- Register first at `/register`

**Admin page not loading**
- Check Firebase credentials in `.env`
- Check browser console for errors

**Data not appearing**
- Verify Firestore is enabled in Firebase Console
- Check browser console for permission errors

Happy building! 🚀
