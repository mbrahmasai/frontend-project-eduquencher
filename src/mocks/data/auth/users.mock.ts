// Mock user data for authentication
export interface MockUser {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'instructor' | 'admin';
  avatar?: string;
  isEmailVerified: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  profile?: {
    phone?: string;
    dateOfBirth?: string;
    bio?: string;
    website?: string;
    socialLinks?: {
      linkedin?: string;
      twitter?: string;
      github?: string;
    };
  };
  preferences?: {
    language: string;
    timezone: string;
    notifications: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
  };
}

export const mockUsers: MockUser[] = [
  {
    id: 'user-1',
    email: 'student@dreamslms.com',
    password: 'password123',
    firstName: 'John',
    lastName: 'Doe',
    role: 'student',
    avatar: '/assets/img/avatar/avatar-1.jpg',
    isEmailVerified: true,
    isActive: true,
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-01-20T10:30:00Z',
    profile: {
      phone: '+1234567890',
      dateOfBirth: '1995-05-15',
      bio: 'Passionate learner interested in web development and design.',
    },
    preferences: {
      language: 'en',
      timezone: 'UTC-5',
      notifications: {
        email: true,
        push: true,
        sms: false,
      },
    },
  },
  {
    id: 'user-2',
    email: 'instructor@dreamslms.com',
    password: 'instructor123',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'instructor',
    avatar: '/assets/img/avatar/avatar-2.jpg',
    isEmailVerified: true,
    isActive: true,
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-25T14:15:00Z',
    profile: {
      phone: '+1234567891',
      dateOfBirth: '1988-08-22',
      bio: 'Experienced software engineer with 10+ years in full-stack development.',
      website: 'https://janesmith.dev',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/janesmith',
        twitter: 'https://twitter.com/janesmith',
        github: 'https://github.com/janesmith',
      },
    },
    preferences: {
      language: 'en',
      timezone: 'UTC-8',
      notifications: {
        email: true,
        push: true,
        sms: true,
      },
    },
  },
  {
    id: 'user-3',
    email: 'admin@dreamslms.com',
    password: 'admin123',
    firstName: 'Robert',
    lastName: 'Johnson',
    role: 'admin',
    avatar: '/assets/img/avatar/avatar-3.jpg',
    isEmailVerified: true,
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-30T16:45:00Z',
    profile: {
      phone: '+1234567892',
      bio: 'System administrator and platform manager.',
    },
    preferences: {
      language: 'en',
      timezone: 'UTC',
      notifications: {
        email: true,
        push: true,
        sms: true,
      },
    },
  },
  {
    id: 'user-4',
    email: 'sarah.wilson@example.com',
    password: 'student456',
    firstName: 'Sarah',
    lastName: 'Wilson',
    role: 'student',
    avatar: '/assets/img/avatar/avatar-4.jpg',
    isEmailVerified: false,
    isActive: true,
    createdAt: '2024-02-01T12:00:00Z',
    updatedAt: '2024-02-01T12:00:00Z',
    profile: {
      dateOfBirth: '2000-03-10',
      bio: 'Computer Science student passionate about AI and machine learning.',
    },
    preferences: {
      language: 'en',
      timezone: 'UTC-5',
      notifications: {
        email: true,
        push: false,
        sms: false,
      },
    },
  },
  {
    id: 'user-5',
    email: 'michael.brown@example.com',
    password: 'instructor789',
    firstName: 'Michael',
    lastName: 'Brown',
    role: 'instructor',
    avatar: '/assets/img/avatar/avatar-5.jpg',
    isEmailVerified: true,
    isActive: true,
    createdAt: '2024-01-20T15:30:00Z',
    updatedAt: '2024-02-05T11:20:00Z',
    profile: {
      phone: '+1234567893',
      dateOfBirth: '1985-11-18',
      bio: 'Data scientist and machine learning expert with industry experience.',
      website: 'https://michaelbrown.ai',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/michaelbrown',
        github: 'https://github.com/michaelbrown',
      },
    },
    preferences: {
      language: 'en',
      timezone: 'UTC-7',
      notifications: {
        email: true,
        push: true,
        sms: false,
      },
    },
  },
];

// Mock authentication tokens
export const mockTokens = {
  accessToken: 'mock-jwt-token-' + Date.now(),
  refreshToken: 'mock-refresh-token-' + Date.now(),
  expiresIn: 3600, // 1 hour
  tokenType: 'Bearer',
};

// Mock permissions for different roles
export const mockPermissions = {
  student: [
    'courses.view',
    'courses.enroll',
    'profile.view',
    'profile.edit',
    'progress.view',
  ],
  instructor: [
    'courses.view',
    'courses.create',
    'courses.edit',
    'courses.delete',
    'students.view',
    'analytics.view',
    'profile.view',
    'profile.edit',
  ],
  admin: [
    'users.view',
    'users.create',
    'users.edit',
    'users.delete',
    'courses.view',
    'courses.create',
    'courses.edit',
    'courses.delete',
    'analytics.view',
    'settings.view',
    'settings.edit',
    'profile.view',
    'profile.edit',
  ],
};
