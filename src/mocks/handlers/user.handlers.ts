// Mock user management handlers (MSW DISABLED)
// import { http, HttpResponse } from 'msw';
import { delay } from '../data/common/delay.utils';
import { mockUsers } from '../data/auth/users.mock';

// MSW handlers are disabled - keeping for reference only
export const userHandlers: any[] = [];

/*
export const userHandlers = [
  // Get user profile
  http.get('/profile', async () => {
    await delay(500);
    
    const user = mockUsers[0]; // Use first user as default
    const { password, ...userProfile } = user;
    
    return HttpResponse.json({
      success: true,
      data: userProfile,
      message: 'Profile retrieved successfully'
    });
  }),

  // Update user profile  
  http.put('/api/v1/users/profile', async ({ request }) => {
    await delay(800);
    const body = await request.json() as Record<string, any>;
    
    return HttpResponse.json({
      success: true,
      data: {
        ...body,
        updatedAt: new Date().toISOString()
      },
      message: 'Profile updated successfully'
    });
  }),
];
*/

export {}; // Ensure this is treated as a module
