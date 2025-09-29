// src/context/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User, getIdToken, signOut } from 'firebase/auth';
import { auth } from '../config/firebase/firebase'; // Adjust the import path as necessary
import { loginWithEmail as serviceLoginWithEmail, loginWithGoogle as serviceLoginWithGoogle, loginWithMicrosoft as serviceLoginWithMicrosoft, registerWithEmail as serviceRegisterWithEmail, loginWithFacebook as serviceLoginWithFacebook } from '../services/auth/authService';
import { forgotPassword as serviceForgotPassword, sendVerificationEmail as serviceSendVerificationEmail } from '../services/auth/authService';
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
  forgotPassword: (email: string) => Promise<void>;
  sendVerificationEmail: () => Promise<void>;
  roles: string[];
  activeRole: string;
  setActiveRole: (role: string) => void;
  setRoles: (roles: string[]) => void;
  justRegistered: boolean;
  setJustRegistered: (val: boolean) => void;
  refreshUserData: () => Promise<void>;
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
  forgotPassword: async () => {},
  sendVerificationEmail: async () => {},
  justRegistered: false,
  setJustRegistered: () => {},
  refreshUserData: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [justRegistered, setJustRegistered] = useState(false);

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
    try {
      const { token, user } = await serviceLoginWithEmail(email, password);
      // Check email verification (Firebase user object)
      // if (user && user.emailVerified === false) {
      //   throw { code: 'auth/email-not-verified' };
      // }
      setIdToken(token);
      setApiUser(user);
      console.log('User logged in:', apiUser);
    } catch (err: any) {
      console.log('Login error:', err);
      switch (err?.code) {
        
        case 'auth/email-already-in-use':
          throw new Error('This email is already registered. Please log in instead.');
        case 'auth/invalid-email':
          throw new Error('Please enter a valid email address.');
        case 'auth/weak-password':
          throw new Error('Password is too weak. Please choose a stronger password.');
        case 'auth/user-not-found':
          throw new Error('No account found with this email.');
        case 'auth/wrong-password':
          throw new Error('Incorrect password. Please try again.');
        case 'auth/invalid-credential':
          throw new Error('Invalid credentials. Please check your email and password.');
        case 'auth/email-not-verified':
          throw new Error('Please verify your email before signing in.');
        default:
          throw new Error('Something went wrong. Please try again.');
      }
    }
  };

    // Register with email
  const registerWithEmail = async (email: string, password: string) => {
    try {
      const { token, user } = await serviceRegisterWithEmail(email, password);
      setJustRegistered(true);
      console.log("User just registered, justRegistered set to", justRegistered);
      setIdToken(token);
      setApiUser(user);
      
      console.log('User registered:', user);
    } catch (err: any) {
      switch (err?.code) {
        case 'auth/email-already-in-use':
          throw new Error('This email is already registered. Please log in instead.');
        case 'auth/invalid-email':
          throw new Error('Please enter a valid email address.');
        case 'auth/weak-password':
          throw new Error('Password is too weak. Please choose a stronger password.');
        default:
          throw new Error('Registration failed. Please try again.');
      }
    }
  };

    // Forgot password
  const forgotPassword = async (email: string) => {
    await serviceForgotPassword(email);
  };

  // Send email verification
  const sendVerificationEmail = async () => {
    await serviceSendVerificationEmail();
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
  
  // Function to refresh user data without re-authentication
  const refreshUserData = async () => {
    if (user && idToken) {
      try {
        const userData = await apiService.getProfile(idToken);
        setApiUser(userData);
        // Update roles based on new subscription plans
        const rolesArr = userData?.data?.subscription_plans?.map((r: any) => (r.name || '').toLowerCase()) || [];
        setRoles(rolesArr);
        // Maintain current active role if it still exists, otherwise reset to default
        const currentActiveRole = localStorage.getItem('activeRole')?.toLowerCase();
        if (currentActiveRole && rolesArr.includes(currentActiveRole)) {
          setActiveRole(currentActiveRole);
        } else {
          // Priority: learner > tutor > professional > user
          let defaultRole = '';
          if (rolesArr.includes('learner')) defaultRole = 'learner';
          else if (rolesArr.includes('tutor')) defaultRole = 'tutor';
          else if (rolesArr.includes('professional')) defaultRole = 'professional';
          else if (rolesArr.includes('user')) defaultRole = 'user';
          setActiveRole(defaultRole);
          localStorage.setItem('activeRole', defaultRole);
        }
      } catch (err) {
        console.error('Failed to refresh user data:', err);
      }
    }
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
      forgotPassword,
      sendVerificationEmail,
      justRegistered,
      setJustRegistered,
      refreshUserData,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
