# Authentication Setup Guide

## ✅ What Was Fixed

The sign-in and sign-up functionality has been completely rebuilt with:

1. **Email/Password Authentication** - Full login and registration forms
2. **Role Selection** - 3 user types (Normal User, Student, Campus Admin)
3. **Conditional Form Fields** - Different fields based on selected role
4. **Dashboard Page** - Protected page that shows after successful login
5. **Auth State Management** - Top navbar updates based on login status

## 🔧 Firebase Configuration Required

The authentication uses Firebase, so you need to set up a Firebase project:

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select existing project
3. Follow the setup wizard

### Step 2: Enable Authentication
1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** provider
3. (Optional) Enable **Google** provider for Google sign-in

### Step 3: Create Firestore Database
1. Go to **Firestore Database** > **Create database**
2. Start in **test mode** (for development)
3. Choose a location closest to your users

### Step 4: Get Your Config
1. Go to **Project Settings** (gear icon) > **General**
2. Scroll to **Your apps** section
3. Click the web icon (`</>`) to add a web app
4. Copy the `firebaseConfig` values

### Step 5: Update .env File
Open `.env` in the `web-app/` directory and replace the placeholder values:

```env
PUBLIC_FIREBASE_API_KEY=AIzaSy...
PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
PUBLIC_FIREBASE_PROJECT_ID=your-project-id
PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
PUBLIC_FIREBASE_MEASUREMENT_ID=G-XYZ123
```

### Step 6: Set Firestore Security Rules
In Firebase Console > **Firestore Database** > **Rules**, use:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow authenticated users to read all posts/campuses/achievements
    match /posts/{postId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    match /campuses/{campusId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    match /achievements/{achievementId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    match /notifications/{notificationId} {
      allow read: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow write: if request.auth != null;
    }
  }
}
```

## 🚀 Testing

### Test Registration:
1. Run dev server: `npm run dev`
2. Go to `http://localhost:4321/register`
3. Select a role (e.g., Normal User)
4. Fill in the form with email and password
5. Click "Create Account"
6. You should be redirected to `/dashboard`

### Test Login:
1. Go to `http://localhost:4321/login`
2. Select your role
3. Enter the email and password you registered with
4. Click "Sign In"
5. You should be redirected to `/dashboard`

### Test Logout:
1. While on `/dashboard`, click the "Logout" button
2. You should be redirected to `/login`

## 📁 Files Modified

- `src/utils/firebase/auth.ts` - Added `signUpWithEmail` and `loginWithEmail` functions
- `src/pages/login.astro` - Rebuilt with role selection and email/password form
- `src/pages/register.astro` - Rebuilt with role selection and email/password form
- `src/pages/dashboard.astro` - Created new dashboard page with auth protection
- `.env` - Created Firebase configuration template

## 🎯 Features

### Login Page (`/login`)
- 3 role selection cards (Normal User, Student, Campus Admin)
- Email and password fields
- Remember me checkbox
- Forgot password link
- Back button to return to role selection
- Error handling with user-friendly messages

### Register Page (`/register`)
- 3 role selection cards (same as login)
- Full Name field
- Email Address field
- Role-specific conditional fields:
  - **Student:** Institution Name
  - **Campus Admin:** Campus Code
  - **Normal User:** No extra fields
- Password + Confirm Password validation
- Terms of Service checkbox
- Back button to return to role selection

### Dashboard Page (`/dashboard`)
- Protected route (redirects to `/login` if not authenticated)
- Displays user name, email, and role
- Quick action cards for navigation
- Logout button
- Recent activity section (placeholder)

### Top Navigation Bar
- Automatically updates based on auth state
- Shows user profile when logged in
- Shows "Login / Signup" button when logged out
- Logout functionality in mobile dropdown menu

## 🔒 Security Notes

- Currently in **test mode** with open Firestore access
- Before going live:
  1. Update Firestore Security Rules (see above)
  2. Enable email verification in Firebase Console
  3. Add reCAPTCHA for registration (optional)
  4. Never commit `.env` file to version control

## 🐛 Troubleshooting

**Error: "User not found" or "Invalid credentials"**
- Make sure you registered first at `/register`
- Check that you're using the correct email/password

**Dashboard not loading**
- Check browser console for errors
- Verify Firebase credentials in `.env`
- Make sure Firestore is enabled in Firebase Console

**Build fails**
- Run `npm install` to ensure all dependencies are installed
- Check that `.env` file exists with all required variables
