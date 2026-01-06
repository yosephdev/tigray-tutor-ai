import { auth, isFirebaseConfigured } from './firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';

export class AuthService {
  async signIn(email: string, password: string) {
    if (!auth) {
      throw new Error('Firebase is not configured. Please set environment variables.');
    }
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result.user;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async signUp(email: string, password: string) {
    if (!auth) {
      throw new Error('Firebase is not configured. Please set environment variables.');
    }
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      return result.user;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async signOut() {
    if (!auth) {
      return;
    }
    await signOut(auth);
  }

  onAuthStateChange(callback: (user: User | null) => void) {
    if (!auth) {
      // Return no-op unsubscribe function
      return () => {};
    }
    return onAuthStateChanged(auth, callback);
  }

  get isConfigured(): boolean {
    return isFirebaseConfigured;
  }
}

export const authService = new AuthService();