import {
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './config';

const googleProvider = new GoogleAuthProvider();

export async function signUpWithEmail(email: string, password: string, fullName: string, role: string, extraData?: any) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      fullName,
      email: user.email || '',
      role,
      provider: 'email',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      uid: user.uid,
      ...extraData
    });

    return { success: true, user };
  } catch (error: any) {
    throw new Error(error.message || 'Failed to sign up');
  }
}

export async function loginWithEmail(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update last login
    await setDoc(doc(db, 'users', user.uid), {
      lastLogin: new Date().toISOString()
    }, { merge: true });

    return { success: true, user };
  } catch (error: any) {
    throw new Error(error.message || 'Failed to sign in');
  }
}

export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Create/update user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      fullName: user.displayName || '',
      email: user.email || '',
      role: 'user',
      photoURL: user.photoURL || null,
      provider: 'google',
      lastLogin: new Date().toISOString(),
      uid: user.uid
    }, { merge: true });

    return { success: true, user };
  } catch (error: any) {
    throw new Error(error.message || 'Failed to sign in with Google');
  }
}

export async function logout() {
  try {
    await signOut(auth);
  } catch (error: any) {
    throw new Error(error.message || 'Failed to logout');
  }
}

export function getCurrentUser() {
  return auth.currentUser;
}

export function onAuthStateChanged(callback: (user: any | null) => void) {
  return auth.onAuthStateChanged(callback);
}

export async function getUserRole(uid: string) {
  const userDoc = await getDoc(doc(db, 'users', uid));
  if (userDoc.exists()) {
    return userDoc.data().role;
  }
  return 'user';
}
