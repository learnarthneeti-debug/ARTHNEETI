import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';

interface UserProfile {
  uid: string;
  name: string;
  institution: string;
  role?: string;
  email: string;
  knowledge?: string;
  topics?: string[];
  createdAt: any;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  showOnboarding: boolean;
  setShowOnboarding: (show: boolean) => void;
  signIn: () => Promise<void>;
  logout: () => Promise<void>;
  handleJoinAction: () => Promise<void>;
  updateProfile: (data: { name: string; institution: string; knowledge: string; role?: string; topics?: string[] }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signIn = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const logout = () => signOut(auth);

  const handleJoinAction = async () => {
    if (!user) {
      await signIn();
      setShowOnboarding(true);
    } else if (!profile) {
      setShowOnboarding(true);
    }
  };

  const updateProfile = async (data: { name: string; institution: string; knowledge: string; role?: string; topics?: string[] }) => {
    if (!user) return;
    const profileData = {
      name: data.name,
      institution: data.institution,
      role: data.role || 'Student',
      knowledge: data.knowledge,
      topics: data.topics || [],
      email: user.email || '',
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'users', user.uid), profileData);
    setProfile(profileData as any);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, showOnboarding, setShowOnboarding, signIn, logout, handleJoinAction, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
