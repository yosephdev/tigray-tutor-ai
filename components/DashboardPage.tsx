'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { firestore } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

export function DashboardPage() {
  const { user } = useAuth();
  const [points, setPoints] = useState(0);

  useEffect(() => {
    if (user) {
      const fetchPoints = async () => {
        const userDocRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setPoints(userDoc.data().points || 0);
        }
      };

      fetchPoints();
    }
  }, [user]);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {user?.displayName || 'User'}!</p>
      <p>You have {points} points.</p>
    </div>
  );
}
