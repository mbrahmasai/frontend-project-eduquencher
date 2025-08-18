// src/context/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User, getIdToken, signOut } from 'firebase/auth';
import { auth } from '../config/firebase/firebase'; // Adjust the import path as necessary
import { loginWithEmail as serviceLoginWithEmail, loginWithGoogle as serviceLoginWithGoogle, loginWithMicrosoft as serviceLoginWithMicrosoft, registerWithEmail as serviceRegisterWithEmail, loginWithFacebook as serviceLoginWithFacebook } from '../services/auth/authService';
// import { apiGet } from '../services/api';
// import { API_ROUTES } from '../constants/api';
import apiService from '../services/api/api.service';

interface AuthContextType {
  user: User | null;
  idToken: string | null;
  apiUser: any;
  loading: boolean;
  logout: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithMicrosoft: () => Promise<void>;
  loginWithFacebook: () => Promise<void>;
  registerWithEmail: (email: string, password: string) => Promise<void>;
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
  loginWithMicrosoft: async () => {},
  loginWithFacebook: async () => {},
  registerWithEmail: async () => {},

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
          const userData = await apiService.getProfile(token);
          console.log('API User data:', userData);
          setApiUser(userData);

          // Set roles and default activeRole based on priority
          const rolesArr = userData?.data?.subscription_plans?.map((r: any) => (r.name || '').toLowerCase()) || [];
          setRoles(rolesArr);
          // Priority: learner > tutor > professional > user
          let defaultRole = '';
          if (rolesArr.includes('learner')) defaultRole = 'learner';
          else if (rolesArr.includes('tutor')) defaultRole = 'tutor';
          else if (rolesArr.includes('professional')) defaultRole = 'professional';
          else if (rolesArr.includes('user')) defaultRole = 'user';
          setActiveRole(defaultRole);
        } catch (err) {
          setApiUser(null);
          setRoles([]);
          setActiveRole('');
        }
      } else {
        setIdToken(null);
        setApiUser(null);
        setRoles([]);
        setActiveRole('');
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

    // Register with email
  const registerWithEmail = async (email: string, password: string) => {
    const { token, user } = await serviceRegisterWithEmail(email, password);
    setIdToken(token);
    setApiUser(user);
    console.log('User registered:', user);
  };

  const loginWithGoogle = async () => {
    const { token, user } = await serviceLoginWithGoogle();
    setIdToken(token);
    setApiUser(user);
    console.log('Google user logged in:', apiUser);
  };

    // Facebook login
  const loginWithFacebook = async () => {
    const { token, user } = await serviceLoginWithFacebook();
    setIdToken(token);
    setApiUser(user);
    console.log('Facebook user logged in:', user);
  };
  
  // Microsoft login using Firebase OAuthProvider
  const loginWithMicrosoft = async () => {
    const { token, user } = await serviceLoginWithMicrosoft();
    setIdToken(token);
    setApiUser(user);
    console.log('Microsoft user logged in:', apiUser);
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
      loginWithMicrosoft,
      roles,
      activeRole,
      setActiveRole,
      setRoles,
      loginWithFacebook,
      registerWithEmail,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
