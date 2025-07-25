// Mock admin handlers
import { delay } from '../data/common/delay.utils';
import { mockUsers } from '../data/auth/users.mock';
import { mockCourses } from '../data/courses/courses.mock';
import { generateMockResponse, paginatedResponse } from '../data/common/response.utils';

export const adminHandlers = [
  // Get admin dashboard
  {
    method: 'GET',
    path: '/admin/dashboard',
    handler: async (req: any) => {
      await delay(1200);
      
      const dashboardData = {
        stats: {
          totalUsers: 15680,
          totalCourses: 156,
          totalRevenue: 125400.75,
          totalInstructors: 48,
          activeStudents: 12340,
          newUsersToday: 23,
          coursesPublishedThisMonth: 8,
          platformGrowth: 15.2,
        },
        recentActivities: [
          {
            id: 'activity-1',
            type: 'user_registration',
            description: 'New user registered: john.doe@example.com',
            timestamp: '2024-02-01T10:30:00Z',
          },
          {
            id: 'activity-2',
            type: 'course_published',
            description: 'Course published: Advanced JavaScript Concepts',
            timestamp: '2024-02-01T09:15:00Z',
          },
          {
            id: 'activity-3',
            type: 'payment_completed',
            description: 'Payment completed: $99.99 for React Course',
            timestamp: '2024-02-01T08:45:00Z',
          },
        ],
        chartData: {
          userGrowth: [
            { month: 'Jan', users: 1200 },
            { month: 'Feb', users: 1450 },
            { month: 'Mar', users: 1680 },
            { month: 'Apr', users: 1920 },
          ],
          revenue: [
            { month: 'Jan', revenue: 8500 },
            { month: 'Feb', revenue: 12300 },
            { month: 'Mar', revenue: 15600 },
            { month: 'Apr', revenue: 18900 },
          ],
        },
        topCourses: [
          {
            id: 'course-1',
            title: 'Complete React.js Developer Course',
            enrollments: 856,
            revenue: 8560.00,
          },
          {
            id: 'course-4',
            title: 'Node.js Backend Development',
            enrollments: 654,
            revenue: 7848.00,
          },
        ],
      };
      
      return generateMockResponse({
        status: 200,
        data: dashboardData,
        message: 'Admin dashboard data retrieved successfully'
      });
    }
  },

  // Get all users
  {
    method: 'GET',
    path: '/admin/users',
    handler: async (req: any) => {
      await delay(800);
      const { page = 1, limit = 20, role, status, search } = req.query || {};
      
      let filteredUsers = [...mockUsers];
      
      // Apply filters
      if (role) {
        filteredUsers = filteredUsers.filter((user: any) => user.role === role);
      }
      
      if (status) {
        if (status === 'active') {
          filteredUsers = filteredUsers.filter((user: any) => user.isActive);
        } else if (status === 'inactive') {
          filteredUsers = filteredUsers.filter((user: any) => !user.isActive);
        }
      }
      
      if (search) {
        filteredUsers = filteredUsers.filter((user: any) =>
          user.firstName.toLowerCase().includes(search.toLowerCase()) ||
          user.lastName.toLowerCase().includes(search.toLowerCase()) ||
          user.email.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      // Remove passwords from response
      const safeUsers = filteredUsers.map(({ password, ...user }: any) => user);
      
      return paginatedResponse(safeUsers, parseInt(page), parseInt(limit));
    }
  },

  // Get user details
  {
    method: 'GET',
    path: '/admin/users/:id',
    handler: async (req: any) => {
      await delay(600);
      const { id } = req.params;
      
      const user = mockUsers.find((u: any) => u.id === id);
      
      if (user) {
        const { password, ...safeUser } = user;
        
        // Additional admin data
        const userDetails = {
          ...safeUser,
          statistics: {
            enrolledCourses: 3,
            completedCourses: 1,
            totalSpent: 179.98,
            lastLoginAt: '2024-02-01T10:30:00Z',
            accountCreatedDays: Math.floor((Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24)),
          },
          recentActivity: [
            {
              action: 'course_enrollment',
              description: 'Enrolled in Python for Data Science',
              timestamp: '2024-01-30T14:20:00Z',
            },
            {
              action: 'login',
              description: 'Logged in from Chrome on Windows',
              timestamp: '2024-02-01T10:30:00Z',
            },
          ],
        };
        
        return generateMockResponse({
          status: 200,
          data: userDetails,
          message: 'User details retrieved successfully'
        });
      } else {
        return generateMockResponse({
          status: 404,
          error: {
            code: 'USER_NOT_FOUND',
            message: 'User not found',
          }
        });
      }
    }
  },

  // Get all courses (admin view)
  {
    method: 'GET',
    path: '/admin/courses',
    handler: async (req: any) => {
      await delay(900);
      const { page = 1, limit = 20, status, category } = req.query || {};
      
      let filteredCourses = [...mockCourses];
      
      if (status) {
        if (status === 'published') {
          filteredCourses = filteredCourses.filter((course: any) => course.isPublished);
        } else if (status === 'draft') {
          filteredCourses = filteredCourses.filter((course: any) => !course.isPublished);
        }
      }
      
      if (category) {
        filteredCourses = filteredCourses.filter((course: any) => 
          course.category.toLowerCase().includes(category.toLowerCase())
        );
      }
      
      return paginatedResponse(filteredCourses, parseInt(page), parseInt(limit));
    }
  },

  // Get course details (admin view)
  {
    method: 'GET',
    path: '/admin/courses/:id',
    handler: async (req: any) => {
      await delay(700);
      const { id } = req.params;
      
      const course = mockCourses.find((c: any) => c.id === id);
      
      if (course) {
        const courseDetails = {
          ...course,
          adminData: {
            totalRevenue: course.price * course.studentsCount,
            averageProgress: Math.floor(Math.random() * 100),
            completionRate: Math.floor(Math.random() * 100),
            refundRequests: Math.floor(Math.random() * 5),
            reportedIssues: Math.floor(Math.random() * 3),
          },
        };
        
        return generateMockResponse({
          status: 200,
          data: courseDetails,
          message: 'Course details retrieved successfully'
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

  // Get analytics
  {
    method: 'GET',
    path: '/admin/analytics',
    handler: async (req: any) => {
      await delay(1500);
      const { period = '30d', metric } = req.query || {};
      
      const analytics = {
        period,
        overview: {
          totalUsers: 15680,
          newUsers: 245,
          activeUsers: 8920,
          totalRevenue: 125400.75,
          revenueGrowth: 12.5,
        },
        userMetrics: {
          registrations: [
            { date: '2024-01-01', count: 25 },
            { date: '2024-01-02', count: 32 },
            { date: '2024-01-03', count: 18 },
            { date: '2024-01-04', count: 41 },
          ],
          activeUsers: [
            { date: '2024-01-01', count: 1250 },
            { date: '2024-01-02', count: 1380 },
            { date: '2024-01-03', count: 1420 },
            { date: '2024-01-04', count: 1456 },
          ],
        },
        courseMetrics: {
          enrollments: [
            { date: '2024-01-01', count: 45 },
            { date: '2024-01-02', count: 52 },
            { date: '2024-01-03', count: 38 },
            { date: '2024-01-04', count: 67 },
          ],
          completions: [
            { date: '2024-01-01', count: 12 },
            { date: '2024-01-02', count: 18 },
            { date: '2024-01-03', count: 15 },
            { date: '2024-01-04', count: 23 },
          ],
        },
        revenueMetrics: {
          daily: [
            { date: '2024-01-01', revenue: 1250.00 },
            { date: '2024-01-02', revenue: 1680.00 },
            { date: '2024-01-03', revenue: 950.00 },
            { date: '2024-01-04', revenue: 2150.00 },
          ],
          monthly: [
            { month: 'Jan', revenue: 35000 },
            { month: 'Feb', revenue: 42000 },
            { month: 'Mar', revenue: 38000 },
            { month: 'Apr', revenue: 48000 },
          ],
        },
        topPerformers: {
          courses: [
            { id: 'course-1', title: 'Complete React.js Developer Course', revenue: 8560 },
            { id: 'course-4', title: 'Node.js Backend Development', revenue: 7848 },
          ],
          instructors: [
            { id: 'user-2', name: 'Jane Smith', revenue: 12450 },
            { id: 'user-5', name: 'Michael Brown', revenue: 8920 },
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

  // Get system settings
  {
    method: 'GET',
    path: '/admin/settings',
    handler: async (req: any) => {
      await delay(600);
      
      const settings = {
        platform: {
          siteName: 'EduQuencher',
          siteDescription: 'Online Academics and Professional Learning Platform',
          contactEmail: 'admin@eduquencher.com',
          maintenanceMode: false,
          allowRegistration: true,
        },
        payments: {
          enableStripe: true,
          enablePayPal: true,
          defaultCurrency: 'USD',
          taxRate: 8.5,
          enableRefunds: true,
        },
        features: {
          enableCertificates: true,
          enableDiscussions: true,
          enableOfflineDownloads: true,
          enableMobileApp: true,
        },
        notifications: {
          enableEmailNotifications: true,
          enablePushNotifications: true,
          enableSMSNotifications: false,
        },
        security: {
          requireEmailVerification: true,
          enableTwoFactorAuth: false,
          passwordMinLength: 8,
          sessionTimeout: 3600,
        },
      };
      
      return generateMockResponse({
        status: 200,
        data: settings,
        message: 'Settings retrieved successfully'
      });
    }
  },

  // Update system settings
  {
    method: 'PUT',
    path: '/admin/settings',
    handler: async (req: any) => {
      await delay(1000);
      const updatedSettings = req.body;
      
      return generateMockResponse({
        status: 200,
        data: updatedSettings,
        message: 'Settings updated successfully'
      });
    }
  },

  // Get reports
  {
    method: 'GET',
    path: '/admin/reports',
    handler: async (req: any) => {
      await delay(1800);
      const { type, period = '30d' } = req.query || {};
      
      const reports = {
        userReport: {
          totalUsers: 15680,
          newUsers: 245,
          activeUsers: 8920,
          usersByRole: {
            students: 14850,
            instructors: 780,
            admins: 50,
          },
          usersByCountry: [
            { country: 'United States', count: 5520 },
            { country: 'India', count: 3140 },
            { country: 'United Kingdom', count: 2350 },
          ],
        },
        courseReport: {
          totalCourses: 156,
          publishedCourses: 142,
          draftCourses: 14,
          totalEnrollments: 45670,
          averageRating: 4.6,
          coursesByCategory: [
            { category: 'Web Development', count: 45 },
            { category: 'Data Science', count: 32 },
            { category: 'Design', count: 28 },
          ],
        },
        revenueReport: {
          totalRevenue: 125400.75,
          monthlyRevenue: 12450.00,
          averageOrderValue: 89.50,
          refundRate: 2.5,
          topPaymentMethods: [
            { method: 'Credit Card', percentage: 75 },
            { method: 'PayPal', percentage: 20 },
            { method: 'Bank Transfer', percentage: 5 },
          ],
        },
      };
      
      return generateMockResponse({
        status: 200,
        data: reports,
        message: 'Reports generated successfully'
      });
    }
  },
];
