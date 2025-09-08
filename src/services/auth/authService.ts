import { GoogleAuthProvider, OAuthProvider, FacebookAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut, createUserWithEmailAndPassword, sendPasswordResetEmail, sendEmailVerification } from 'firebase/auth';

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
    // Block login if user is not verified
    // if (userCredential.user && userCredential.user.emailVerified === false) {
    //   throw { code: 'auth/email-not-verified' };
    // }
    const token = await userCredential.user.getIdToken();

    console.log('User logged in:', userCredential.user);

    // Call your backend API to fetch user info
    const userData = await apiService.getProfile(token);

    console.log('User data from backend:', userData);

    return { token, user: userData };
  } catch (error: any) {
    let message = 'Something went wrong. Please try again.';
    switch (error?.code) {
      case 'auth/email-already-in-use':
        message = 'This email is already registered. Please log in instead.';
        break;
      case 'auth/invalid-email':
        message = 'Please enter a valid email address.';
        break;
      case 'auth/weak-password':
        message = 'Password is too weak. Please choose a stronger password.';
        break;
      case 'auth/user-not-found':
        message = 'No account found with this email.';
        break;
      case 'auth/wrong-password':
        message = 'Incorrect password. Please try again.';
        break;
      case 'auth/invalid-credential':
        message = 'Invalid credentials. Please check your email and password.';
        break;
      case 'auth/email-not-verified':
        message = 'Please verify your email before signing in.';
        break;
    }
    throw new Error(message);
  }
}


// Forgot password (send reset email)
export async function forgotPassword(email: string) {
  try {
    await sendPasswordResetEmail(auth, email);
    console.log('Password reset email sent to:', email);
    return true;
  } catch (error) {
    console.error('Failed to send password reset email:', error);
    throw error;
  }
}

// Send email verification to current user
export async function sendVerificationEmail() {
  try {
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
      console.log('Verification email sent to:', auth.currentUser.email);
      return true;
    } else {
      throw new Error('No user is currently signed in.');
    }
  } catch (error) {
    console.error('Failed to send verification email:', error);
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
    const userData = await apiService.getProfile(token);

    console.log('User data from backend:', userData);
    return { token, user: userData };
  } catch (error: any) {
    let message = 'Registration failed. Please try again.';
    switch (error?.code) {
      case 'auth/email-already-in-use':
        message = 'This email is already registered. Please log in instead.';
        break;
      case 'auth/invalid-email':
        message = 'Please enter a valid email address.';
        break;
      case 'auth/weak-password':
        message = 'Password is too weak. Please choose a stronger password.';
        break;
    }
    throw new Error(message);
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
