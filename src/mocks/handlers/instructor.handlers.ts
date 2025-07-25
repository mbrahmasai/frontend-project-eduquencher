// Mock instructor handlers
import { delay } from '../data/common/delay.utils';
import { mockCourses } from '../data/courses/courses.mock';
import { generateMockResponse, paginatedResponse } from '../data/common/response.utils';

export const instructorHandlers = [
  // Get instructor dashboard
  {
    method: 'GET',
    path: '/instructor/dashboard',
    handler: async (req: any) => {
      await delay(1000);
      
      const dashboardData = {
        stats: {
          totalCourses: 8,
          totalStudents: 2456,
          totalEarnings: 12450.75,
          avgRating: 4.7,
          coursesInProgress: 3,
          completedCourses: 5,
        },
        recentEnrollments: [
          {
            id: 'enrollment-1',
            studentName: 'John Doe',
            courseName: 'Complete React.js Developer Course',
            enrolledAt: '2024-02-01T10:00:00Z',
            progress: 25,
          },
          {
            id: 'enrollment-2',
            studentName: 'Sarah Wilson',
            courseName: 'Node.js Backend Development',
            enrolledAt: '2024-02-01T08:30:00Z',
            progress: 15,
          },
        ],
        earnings: {
          thisMonth: 1250.00,
          lastMonth: 980.50,
          growth: 27.5,
          currency: 'USD',
        },
        topCourses: [
          {
            id: 'course-1',
            title: 'Complete React.js Developer Course',
            students: 856,
            rating: 4.8,
            earnings: 4280.00,
          },
          {
            id: 'course-4',
            title: 'Node.js Backend Development',
            students: 654,
            rating: 4.9,
            earnings: 3920.00,
          },
        ],
      };
      
      return generateMockResponse({
        status: 200,
        data: dashboardData,
        message: 'Dashboard data retrieved successfully'
      });
    }
  },

  // Get instructor courses
  {
    method: 'GET',
    path: '/instructor/courses',
    handler: async (req: any) => {
      await delay(800);
      const { page = 1, limit = 10, status } = req.query || {};
      
      let instructorCourses = mockCourses.filter((course: any) => course.instructorId === 'user-2');
      
      if (status) {
        if (status === 'published') {
          instructorCourses = instructorCourses.filter((course: any) => course.isPublished);
        } else if (status === 'draft') {
          instructorCourses = instructorCourses.filter((course: any) => !course.isPublished);
        }
      }
      
      return paginatedResponse(instructorCourses, parseInt(page), parseInt(limit));
    }
  },

  // Create new course
  {
    method: 'POST',
    path: '/instructor/courses',
    handler: async (req: any) => {
      await delay(1200);
      const courseData = req.body;
      
      const newCourse = {
        id: 'course-' + Date.now(),
        ...courseData,
        instructorId: 'user-2',
        instructorName: 'Jane Smith',
        instructorAvatar: '/assets/img/avatar/avatar-2.jpg',
        rating: 0,
        reviewsCount: 0,
        studentsCount: 0,
        isPublished: false,
        isFeatured: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      return generateMockResponse({
        status: 201,
        data: newCourse,
        message: 'Course created successfully'
      });
    }
  },

  // Update course
  {
    method: 'PUT',
    path: '/instructor/courses/:id',
    handler: async (req: any) => {
      await delay(1000);
      const { id } = req.params;
      const updates = req.body;
      
      const courseIndex = mockCourses.findIndex((course: any) => course.id === id);
      
      if (courseIndex !== -1) {
        mockCourses[courseIndex] = {
          ...mockCourses[courseIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        
        return generateMockResponse({
          status: 200,
          data: mockCourses[courseIndex],
          message: 'Course updated successfully'
        });
      } else {
        return generateMockResponse({
          status: 404,
          error: {
            code: 'COURSE_NOT_FOUND',
            message: 'Course not found',
          }
        });
      }
    }
  },

  // Delete course
  {
    method: 'DELETE',
    path: '/instructor/courses/:id',
    handler: async (req: any) => {
      await delay(800);
      const { id } = req.params;
      
      const courseIndex = mockCourses.findIndex((course: any) => course.id === id);
      
      if (courseIndex !== -1) {
        mockCourses.splice(courseIndex, 1);
        
        return generateMockResponse({
          status: 200,
          message: 'Course deleted successfully'
        });
      } else {
        return generateMockResponse({
          status: 404,
          error: {
            code: 'COURSE_NOT_FOUND',
            message: 'Course not found',
          }
        });
      }
    }
  },

  // Get students
  {
    method: 'GET',
    path: '/instructor/students',
    handler: async (req: any) => {
      await delay(700);
      const { page = 1, limit = 10, courseId } = req.query || {};
      
      const students = [
        {
          id: 'student-1',
          name: 'John Doe',
          email: 'john@example.com',
          avatar: '/assets/img/avatar/avatar-1.jpg',
          enrolledCourses: 3,
          completedCourses: 1,
          totalProgress: 65,
          lastActive: '2024-02-01T14:30:00Z',
          enrolledAt: '2024-01-15T10:00:00Z',
        },
        {
          id: 'student-2',
          name: 'Sarah Wilson',
          email: 'sarah@example.com',
          avatar: '/assets/img/avatar/avatar-4.jpg',
          enrolledCourses: 2,
          completedCourses: 0,
          totalProgress: 35,
          lastActive: '2024-02-01T09:15:00Z',
          enrolledAt: '2024-01-20T16:45:00Z',
        },
      ];
      
      return paginatedResponse(students, parseInt(page), parseInt(limit));
    }
  },

  // Get instructor analytics
  {
    method: 'GET',
    path: '/instructor/analytics',
    handler: async (req: any) => {
      await delay(1200);
      const { period = '30d' } = req.query || {};
      
      const analytics = {
        period,
        enrollments: {
          total: 156,
          growth: 12.5,
          chartData: [
            { date: '2024-01-01', value: 10 },
            { date: '2024-01-02', value: 15 },
            { date: '2024-01-03', value: 8 },
            { date: '2024-01-04', value: 22 },
            { date: '2024-01-05', value: 18 },
          ],
        },
        revenue: {
          total: 3250.75,
          growth: 8.3,
          chartData: [
            { date: '2024-01-01', value: 250 },
            { date: '2024-01-02', value: 380 },
            { date: '2024-01-03', value: 190 },
            { date: '2024-01-04', value: 520 },
            { date: '2024-01-05', value: 420 },
          ],
        },
        coursePerformance: [
          {
            courseId: 'course-1',
            title: 'Complete React.js Developer Course',
            enrollments: 85,
            completionRate: 72.5,
            avgRating: 4.8,
          },
          {
            courseId: 'course-4',
            title: 'Node.js Backend Development',
            enrollments: 71,
            completionRate: 68.2,
            avgRating: 4.9,
          },
        ],
        demographics: {
          countries: [
            { country: 'United States', percentage: 35 },
            { country: 'India', percentage: 20 },
            { country: 'United Kingdom', percentage: 15 },
            { country: 'Canada', percentage: 12 },
            { country: 'Others', percentage: 18 },
          ],
          ageGroups: [
            { range: '18-24', percentage: 25 },
            { range: '25-34', percentage: 45 },
            { range: '35-44', percentage: 20 },
            { range: '45+', percentage: 10 },
          ],
        },
      };
      
      return generateMockResponse({
        status: 200,
        data: analytics,
        message: 'Analytics data retrieved successfully'
      });
    }
  },

  // Get earnings
  {
    method: 'GET',
    path: '/instructor/earnings',
    handler: async (req: any) => {
      await delay(600);
      
      const earnings = {
        total: 12450.75,
        available: 8920.50,
        pending: 2130.25,
        withdrawn: 1400.00,
        currency: 'USD',
        nextPayoutDate: '2024-02-15T00:00:00Z',
        transactions: [
          {
            id: 'txn-1',
            type: 'earning',
            amount: 79.99,
            description: 'Course purchase: Python for Data Science',
            date: '2024-02-01T10:00:00Z',
            status: 'completed',
          },
          {
            id: 'txn-2',
            type: 'payout',
            amount: -500.00,
            description: 'Bank transfer',
            date: '2024-01-31T15:30:00Z',
            status: 'completed',
          },
        ],
      };
      
      return generateMockResponse({
        status: 200,
        data: earnings,
        message: 'Earnings data retrieved successfully'
      });
    }
  },
];
