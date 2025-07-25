// Mock authentication handlers
import { http, HttpResponse } from 'msw';
import { delay } from '../data/common/delay.utils';
import { mockUsers } from '../data/auth/users.mock';

export const authHandlers = [
  // Login handler
  http.post('/api/v1/auth/login', async ({ request }) => {
    await delay(1000);
    const body = await request.json() as { email: string; password: string };
    
    const user = mockUsers.find(u => u.email === body.email && u.password === body.password);
    
    if (user) {
      return HttpResponse.json({
        success: true,
        data: {
          user: { ...user, password: undefined },
          token: 'mock-jwt-token-' + Date.now(),
          refreshToken: 'mock-refresh-token-' + Date.now(),
          expiresIn: 3600,
        },
        message: 'Login successful'
      });
    } else {
      return HttpResponse.json({
        success: false,
        message: 'Invalid credentials',
        errors: ['Invalid email or password']
      }, { status: 401 });
    }
  }),

  // Register handler
  http.post('/api/v1/auth/register', async ({ request }) => {
    await delay(1500);
    const body = await request.json() as { 
      email: string; 
      password: string; 
      firstName: string; 
      lastName: string;
      role?: string;
    };
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === body.email);
    if (existingUser) {
      return HttpResponse.json({
        success: false,
        message: 'User already exists',
        errors: ['Email is already registered']
      }, { status: 409 });
    }
    
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email: body.email,
      firstName: body.firstName,
      lastName: body.lastName,
      role: body.role || 'student',
      avatar: 'https://via.placeholder.com/150',
      isEmailVerified: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return HttpResponse.json({
      success: true,
      data: {
        user: newUser,
        token: 'mock-jwt-token-' + Date.now(),
        refreshToken: 'mock-refresh-token-' + Date.now(),
        expiresIn: 3600,
      },
      message: 'Registration successful'
    });
  }),

  // Logout handler
  http.post('/api/v1/auth/logout', async () => {
    await delay(500);
    return HttpResponse.json({
      success: true,
      message: 'Logout successful'
    });
  }),
];

export {}; // Ensure this is treated as a module
