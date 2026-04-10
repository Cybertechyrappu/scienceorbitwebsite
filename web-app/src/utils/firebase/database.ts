import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  where
} from 'firebase/firestore';
import { db } from './config';

// Posts/Orbits
export async function createPost(data: any) {
  const docRef = await addDoc(collection(db, 'posts'), {
    ...data,
    createdAt: new Date().toISOString(),
    likesCount: 0
  });
  return docRef;
}

export async function getPosts() {
  const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Users
export async function getUsers() {
  const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Campuses
export async function createCampus(data: any) {
  const docRef = await addDoc(collection(db, 'campuses'), {
    ...data,
    score: data.score || 0,
    createdAt: new Date().toISOString()
  });
  return docRef;
}

export async function getCampuses() {
  const q = query(collection(db, 'campuses'), orderBy('score', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Achievements
export async function createAchievement(data: any) {
  const docRef = await addDoc(collection(db, 'achievements'), {
    ...data,
    createdAt: new Date().toISOString()
  });
  return docRef;
}

export async function getAchievements() {
  const querySnapshot = await getDocs(collection(db, 'achievements'));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Notifications
export async function createNotification(data: any) {
  const docRef = await addDoc(collection(db, 'notifications'), {
    ...data,
    read: false,
    createdAt: new Date().toISOString()
  });
  return docRef;
}

export async function getUserNotifications(userId: string) {
  const q = query(
    collection(db, 'notifications'), 
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Generic function to add to any collection
export async function addToCollection(collectionName: string, data: any) {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: new Date().toISOString()
  });
  return docRef;
}

export async function getFromCollection(collectionName: string) {
  const querySnapshot = await getDocs(collection(db, collectionName));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}
