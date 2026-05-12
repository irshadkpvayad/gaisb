'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup } from 'firebase/auth';
import { auth, db, googleProvider } from './firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';

export interface AppUser {
  uid: string;
  name: string;
  email: string;
  profilePicture: string;
  bio: string;
  joinedDate: number;
  role: 'user' | 'admin';
  totalPosts: number;
  totalComments: number;
  rating: number;
  followersCount: number;
  followingCount: number;
}

interface AuthContextType {
  user: User | null;
  appUser: AppUser | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  appUser: null,
  loading: true,
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        try {
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            setAppUser(userSnap.data() as AppUser);
          } else {
            // New user registration
            const isEmailAdmin = firebaseUser.email === 'geektyle8@gmail.com';
            const newAppUser: AppUser = {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || 'Anonymous User',
              email: firebaseUser.email || '',
              profilePicture: firebaseUser.photoURL || '',
              bio: '',
              joinedDate: Date.now(),
              role: isEmailAdmin ? 'admin' : 'user',
              totalPosts: 0,
              totalComments: 0,
              rating: 0,
              followersCount: 0,
              followingCount: 0,
            };
            
            await setDoc(userRef, newAppUser);
            setAppUser(newAppUser);
            toast.success('Account created successfully!');
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          toast.error("Failed to load user profile.");
        }
      } else {
        setAppUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success('Signed in with Google!');
    } catch (error: any) {
      console.error('Error signing in:', error);
      toast.error(error.message || 'Failed to sign in.');
    }
  };

  const signOut = async () => {
    try {
      await auth.signOut();
      toast.success('Signed out successfully.');
    } catch (error) {
      console.error('Error signing out:', error);
      toast.error('Failed to sign out.');
    }
  };

  return (
    <AuthContext.Provider value={{ user, appUser, loading, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
