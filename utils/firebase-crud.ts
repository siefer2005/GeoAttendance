import { addDoc, collection, doc, getDoc, getDocs, onSnapshot, query, setDoc, where } from 'firebase/firestore';
import { db } from './firebase';

// Add attendance record
export async function addAttendance({ studentId, className, status, timestamp }: { studentId: string, className: string, status: string, timestamp: string }) {
  return await addDoc(collection(db, 'attendance'), {
    studentId,
    className,
    status,
    timestamp,
  });
}

// Get all attendance records for a student
export async function getAttendance(studentId: string) {
  const q = query(collection(db, 'attendance'), where('studentId', '==', studentId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => d.data());
}

// Subscribe to real-time attendance updates for a student; returns unsubscribe
export function subscribeAttendance(
  studentId: string,
  onChange: (records: Array<{ className: string; status: string; timestamp: string }>) => void
) {
  const q = query(collection(db, 'attendance'), where('studentId', '==', studentId));
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((d) => d.data() as any);
    onChange(
      data.map((r: any) => ({
        className: r.className,
        status: r.status,
        timestamp: r.timestamp,
      }))
    );
  });
  return unsubscribe;
}

// Add or update full user profile
export async function setUserProfile(payload: {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  department?: string;
  studentId?: string;
  year?: string;
  semester?: string;
  role: string;
  profileImage?: string | null;
}) {
  const { uid, ...data } = payload;
  return await setDoc(doc(db, 'users', uid), data, { merge: true });
}

// Get user profile
export async function getUserProfile(uid: string) {
  const userDoc = await getDoc(doc(db, 'users', uid));
  return userDoc.exists() ? userDoc.data() : null;
}
