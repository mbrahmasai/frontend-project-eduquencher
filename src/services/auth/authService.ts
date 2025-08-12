import { GoogleAuthProvider, OAuthProvider, FacebookAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut, createUserWithEmailAndPassword } from 'firebase/auth';

import { auth } from '../../config/firebase/firebase';
import apiService from '../api/api.service';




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
  const userData = await apiService.getProfile(token);


    console.log('User data from backend:', userData);

    return { token, user: userData };
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
}



export async function loginWithGoogle() {
const provider = new GoogleAuthProvider();

  const result = await signInWithPopup(auth, provider);
  const user = result.user;
  const token = await user.getIdToken();
  console.log('Google user logged in:', user);

  // You can now call your backend if needed
  const userData = await apiService.getProfile(token);
  console.log('User data from backend:', userData);

  return { token, user: userData };
}

// Register with email and password
export async function registerWithEmail(email: string, password: string) {
  try {
    // Firebase registration
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken();
    console.log('User registered:', userCredential.user);

    // Call your backend API to fetch user info (or create user profile if needed)
    const userData = await apiService.request('/profile', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('User data from backend:', userData);
    return { token, user: userData };
  } catch (error) {
    console.error('Registration failed:', error);
    throw error;
  }
};


// Facebook login
export async function loginWithFacebook() {
  const provider = new FacebookAuthProvider();
  const result = await signInWithPopup(auth, provider);
  const user = result.user;
  const token = await user.getIdToken();
  // Fetch backend user profile if needed
  const userData = await apiService.getProfile(token);
  console.log('Facebook user logged in:', userData);
  return { token, user: userData };
}


// Microsoft login
export async function loginWithMicrosoft() {
  const provider = new OAuthProvider('microsoft.com');
  provider.addScope('User.Read');
  provider.addScope('AppCatalog.Read.All');
  const result = await signInWithPopup(auth, provider);

  const user = result.user;
  const token = await user.getIdToken(); // For your backend

  // 👇 Get the Microsoft OAuth credential
  const credential = OAuthProvider.credentialFromResult(result);
  const msAccessToken = credential?.accessToken; // This is what you use for Microsoft Graph API

  // Optional: If you need profile from your backend (with Firebase auth)
  const userData = await apiService.getProfile(token);

  console.log('Microsoft user logged in:', msAccessToken);

  return { token, msAccessToken, user: userData };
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
