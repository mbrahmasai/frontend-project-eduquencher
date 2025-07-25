import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../config/firebase/firebase';
import apiService from '../api/api.service';
// import {apiGet} from './api';
// import { API_ROUTES } from '../constants/api';
// import { useAuth } from '../../context/AuthContext';

// const TENANT_ID = '00000000-0000-0000-0000-000000000001';

interface LoginResponse {
  token: string;
  user: any;
}

export async function loginWithEmail(email: string, password: string) {
  try {
    // Firebase authentication
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken();

    console.log('User logged in:', userCredential.user);

    // Call your backend API to fetch user info
    const userData = await apiService.request('/profile', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('User data from backend:', userData);

    return { token, user: userData };
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
}

const provider = new GoogleAuthProvider();

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, provider);
  const user = result.user;
  const token = await user.getIdToken();
  console.log('Google user logged in:', user);

  // You can now call your backend if needed
  const userData = await apiService.getProfile(token);
  console.log('User data from backend:', userData);

  return { token, user: userData };
}


export async function logout() {
  try {
    await signOut(auth);
    console.log('User signed out');
  } catch (error) {
    console.error('Sign out failed:', error);
    throw error;
  }
}
