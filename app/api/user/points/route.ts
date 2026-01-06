import { admin } from '@/lib/firebase-admin';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'User ID is required' });
  }

  try {
    const userRef = admin.firestore().collection('users').doc(userId);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      await userRef.set({ points: 1 });
    } else {
      await userRef.update({ points: admin.firestore.FieldValue.increment(1) });
    }

    res.status(200).json({ message: 'Points awarded successfully' });
  } catch (error) {
    console.error('Error awarding points:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
