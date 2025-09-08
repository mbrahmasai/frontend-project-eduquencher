// Mock course handlers (MSW DISABLED)
// import { http, HttpResponse } from 'msw';

// MSW handlers are disabled - keeping for reference only
export const courseHandlers: any[] = [];

/*
import { delay } from '../data/common/delay.utils';

// Simple mock course data
const mockCourses = [
  {
    id: '1',
    title: 'React Fundamentals',
    description: 'Learn the basics of React development',
    category: 'Web Development',
    level: 'Beginner',
    price: 99.99,
    instructor: 'John Smith',
    duration: '8 hours',
    rating: 4.5,
    enrolledStudents: 150,
    thumbnail: 'https://via.placeholder.com/300x200',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    title: 'Advanced JavaScript',
    description: 'Master advanced JavaScript concepts',
    category: 'Programming',
    level: 'Advanced',
    price: 149.99,
    instructor: 'Jane Doe',
    duration: '12 hours',
    rating: 4.8,
    enrolledStudents: 89,
    thumbnail: 'https://via.placeholder.com/300x200',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  }
];

export const courseHandlers = [
  // Get courses list
  http.get('/api/v1/courses', async ({ request }) => {
    await delay(800);
    const url = new URL(request.url);
    
    return HttpResponse.json({
      success: true,
      data: {
        courses: mockCourses,
        pagination: {
          page: 1,
          limit: 12,
          total: mockCourses.length,
          totalPages: 1
        }
      }
    });
  }),
];
*/

export {}; // Ensure this is treated as a module
