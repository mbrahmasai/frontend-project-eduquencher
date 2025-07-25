// src/context/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User, getIdToken, signOut } from 'firebase/auth';
import { auth } from '../config/firebase/firebase'; // Adjust the import path as necessary
import { loginWithEmail as serviceLoginWithEmail, loginWithGoogle as serviceLoginWithGoogle } from '../services/auth/authService';
// import { apiGet } from '../services/api';
// import { API_ROUTES } from '../constants/api';
import apiService from '../services/api/api.service';

interface AuthContextType {
  user: User | null;
  idToken: string | null;
  apiUser: any; // <-- Add this
  loading: boolean;
  logout: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>; // <-- Add this
  loginWithGoogle: () => Promise<void>; // <-- Add this
  roles: string[];
  activeRole: string;
  setActiveRole: (role: string) => void;
  setRoles: (roles: string[]) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  idToken: null,
  apiUser: null,
  loading: true,
  logout: async () => {},
  loginWithEmail: async () => {},
  loginWithGoogle: async () => {},
  roles: [],
  activeRole: '',
  setActiveRole: () => {},
  setRoles: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [apiUser, setApiUser] = useState<any>(null); // <-- Add this
  const [idToken, setIdToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [roles, setRoles] = useState<string[]>([]);
  const [activeRole, setActiveRole] = useState<string>(''); // default empty
  

  // Handle user state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const token = await firebaseUser.getIdToken();
        setIdToken(token);
        // Fetch apiUser from backend
        try {
          console.log('Fetching API user data...');
          // const userData = await apiService.getProfile();
            const userData = await apiService.getProfile(token);
          
          console.log('API User data:', userData);

          setApiUser(userData);
        } catch (err) {
          setApiUser(null);
        }
      } else {
        setIdToken(null);
        setApiUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Optional: Refresh token every hour
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (user) {
      interval = setInterval(async () => {
        const token = await user.getIdToken(true); // force refresh
        setIdToken(token);
      }, 60 * 60 * 1000); // every 1 hour
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [user]);


  // Add login functions that call authService and update context state
  const loginWithEmail = async (email: string, password: string) => {
    const { token, user } = await serviceLoginWithEmail(email, password);
    setIdToken(token);
    setApiUser(user);
    console.log('User logged in:', apiUser);
  };

  const loginWithGoogle = async () => {
    const { token, user } = await serviceLoginWithGoogle();
    setIdToken(token);
    setApiUser(user);
    console.log('Google user logged in:', apiUser);
  };

    // ✅ Add logout function here
  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setIdToken(null);
    setApiUser(null);
  };
  return (
    <AuthContext.Provider value={{
      user,
      idToken,
      apiUser, // <-- Provide backend user
      loading,
      logout,
      loginWithEmail,
      loginWithGoogle,
      roles,
      activeRole,
      setActiveRole,
      setRoles,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
