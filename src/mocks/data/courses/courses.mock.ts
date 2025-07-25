// Mock course data
export interface MockCourse {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  price: number;
  originalPrice?: number;
  currency: string;
  duration: number; // in hours
  language: string;
  thumbnail: string;
  videoPreview?: string;
  rating: number;
  reviewsCount: number;
  studentsCount: number;
  instructorId: string;
  instructorName: string;
  instructorAvatar: string;
  tags: string[];
  learningOutcomes: string[];
  requirements: string[];
  syllabus: {
    id: string;
    title: string;
    duration: number;
    lessons: {
      id: string;
      title: string;
      duration: number;
      type: 'video' | 'text' | 'quiz' | 'assignment';
      isPreview: boolean;
    }[];
  }[];
  isPublished: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export const mockCourses: MockCourse[] = [
  {
    id: 'course-1',
    title: 'Complete React.js Developer Course',
    description: 'Master React.js from basics to advanced concepts. Build real-world projects and learn industry best practices.',
    shortDescription: 'Learn React.js from scratch with hands-on projects',
    category: 'Web Development',
    level: 'intermediate',
    price: 99.99,
    originalPrice: 199.99,
    currency: 'USD',
    duration: 40,
    language: 'English',
    thumbnail: '/assets/img/course/course-1.jpg',
    videoPreview: '/assets/videos/course-1-preview.mp4',
    rating: 4.8,
    reviewsCount: 1240,
    studentsCount: 15680,
    instructorId: 'user-2',
    instructorName: 'Jane Smith',
    instructorAvatar: '/assets/img/avatar/avatar-2.jpg',
    tags: ['React', 'JavaScript', 'Frontend', 'Web Development'],
    learningOutcomes: [
      'Build modern React applications',
      'Understand React hooks and state management',
      'Create reusable components',
      'Implement routing with React Router',
      'Deploy React applications',
    ],
    requirements: [
      'Basic JavaScript knowledge',
      'Understanding of HTML and CSS',
      'Node.js installed on your computer',
    ],
    syllabus: [
      {
        id: 'section-1',
        title: 'Introduction to React',
        duration: 8,
        lessons: [
          {
            id: 'lesson-1-1',
            title: 'What is React?',
            duration: 15,
            type: 'video',
            isPreview: true,
          },
          {
            id: 'lesson-1-2',
            title: 'Setting up Development Environment',
            duration: 20,
            type: 'video',
            isPreview: true,
          },
          {
            id: 'lesson-1-3',
            title: 'Your First React Component',
            duration: 25,
            type: 'video',
            isPreview: false,
          },
        ],
      },
      {
        id: 'section-2',
        title: 'React Fundamentals',
        duration: 12,
        lessons: [
          {
            id: 'lesson-2-1',
            title: 'JSX and Components',
            duration: 30,
            type: 'video',
            isPreview: false,
          },
          {
            id: 'lesson-2-2',
            title: 'Props and State',
            duration: 35,
            type: 'video',
            isPreview: false,
          },
          {
            id: 'lesson-2-3',
            title: 'Event Handling',
            duration: 25,
            type: 'video',
            isPreview: false,
          },
        ],
      },
    ],
    isPublished: true,
    isFeatured: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-02-01T14:30:00Z',
  },
  {
    id: 'course-2',
    title: 'Python for Data Science',
    description: 'Complete Python course for data science. Learn pandas, numpy, matplotlib, and machine learning basics.',
    shortDescription: 'Master Python for data analysis and machine learning',
    category: 'Data Science',
    level: 'beginner',
    price: 79.99,
    originalPrice: 149.99,
    currency: 'USD',
    duration: 35,
    language: 'English',
    thumbnail: '/assets/img/course/course-2.jpg',
    rating: 4.7,
    reviewsCount: 892,
    studentsCount: 12340,
    instructorId: 'user-5',
    instructorName: 'Michael Brown',
    instructorAvatar: '/assets/img/avatar/avatar-5.jpg',
    tags: ['Python', 'Data Science', 'Machine Learning', 'Pandas'],
    learningOutcomes: [
      'Master Python programming fundamentals',
      'Work with data using pandas and numpy',
      'Create visualizations with matplotlib',
      'Build basic machine learning models',
      'Handle real-world datasets',
    ],
    requirements: [
      'No programming experience required',
      'Basic mathematics knowledge',
      'Computer with internet connection',
    ],
    syllabus: [
      {
        id: 'section-1',
        title: 'Python Basics',
        duration: 10,
        lessons: [
          {
            id: 'lesson-1-1',
            title: 'Introduction to Python',
            duration: 20,
            type: 'video',
            isPreview: true,
          },
          {
            id: 'lesson-1-2',
            title: 'Variables and Data Types',
            duration: 25,
            type: 'video',
            isPreview: false,
          },
        ],
      },
    ],
    isPublished: true,
    isFeatured: true,
    createdAt: '2024-01-20T09:00:00Z',
    updatedAt: '2024-01-25T16:45:00Z',
  },
  {
    id: 'course-3',
    title: 'UI/UX Design Fundamentals',
    description: 'Learn the principles of user interface and user experience design. Create beautiful and functional designs.',
    shortDescription: 'Master UI/UX design principles and tools',
    category: 'Design',
    level: 'beginner',
    price: 0, // Free course
    currency: 'USD',
    duration: 20,
    language: 'English',
    thumbnail: '/assets/img/course/course-3.jpg',
    rating: 4.6,
    reviewsCount: 567,
    studentsCount: 8920,
    instructorId: 'user-2',
    instructorName: 'Jane Smith',
    instructorAvatar: '/assets/img/avatar/avatar-2.jpg',
    tags: ['UI Design', 'UX Design', 'Figma', 'Design Principles'],
    learningOutcomes: [
      'Understand design principles',
      'Create user-friendly interfaces',
      'Use design tools like Figma',
      'Conduct user research',
      'Build design systems',
    ],
    requirements: [
      'No design experience required',
      'Computer with internet access',
      'Figma account (free)',
    ],
    syllabus: [
      {
        id: 'section-1',
        title: 'Design Fundamentals',
        duration: 8,
        lessons: [
          {
            id: 'lesson-1-1',
            title: 'What is UI/UX Design?',
            duration: 15,
            type: 'video',
            isPreview: true,
          },
        ],
      },
    ],
    isPublished: true,
    isFeatured: false,
    createdAt: '2024-02-01T11:00:00Z',
    updatedAt: '2024-02-01T11:00:00Z',
  },
  {
    id: 'course-4',
    title: 'Node.js Backend Development',
    description: 'Build scalable backend applications with Node.js, Express, and MongoDB. Learn REST APIs and authentication.',
    shortDescription: 'Master backend development with Node.js',
    category: 'Web Development',
    level: 'intermediate',
    price: 119.99,
    originalPrice: 229.99,
    currency: 'USD',
    duration: 45,
    language: 'English',
    thumbnail: '/assets/img/course/course-4.jpg',
    rating: 4.9,
    reviewsCount: 1580,
    studentsCount: 9876,
    instructorId: 'user-2',
    instructorName: 'Jane Smith',
    instructorAvatar: '/assets/img/avatar/avatar-2.jpg',
    tags: ['Node.js', 'Express', 'MongoDB', 'REST API', 'Backend'],
    learningOutcomes: [
      'Build REST APIs with Express',
      'Work with MongoDB databases',
      'Implement authentication and authorization',
      'Deploy applications to cloud platforms',
      'Handle file uploads and processing',
    ],
    requirements: [
      'JavaScript knowledge required',
      'Basic understanding of HTTP',
      'Node.js installed',
    ],
    syllabus: [
      {
        id: 'section-1',
        title: 'Node.js Fundamentals',
        duration: 12,
        lessons: [
          {
            id: 'lesson-1-1',
            title: 'Introduction to Node.js',
            duration: 20,
            type: 'video',
            isPreview: true,
          },
        ],
      },
    ],
    isPublished: true,
    isFeatured: true,
    createdAt: '2024-01-10T14:00:00Z',
    updatedAt: '2024-01-30T09:20:00Z',
  },
  {
    id: 'course-5',
    title: 'Digital Marketing Masterclass',
    description: 'Complete digital marketing course covering SEO, social media, email marketing, and paid advertising.',
    shortDescription: 'Master all aspects of digital marketing',
    category: 'Marketing',
    level: 'beginner',
    price: 89.99,
    originalPrice: 179.99,
    currency: 'USD',
    duration: 30,
    language: 'English',
    thumbnail: '/assets/img/course/course-5.jpg',
    rating: 4.5,
    reviewsCount: 743,
    studentsCount: 6543,
    instructorId: 'user-2',
    instructorName: 'Jane Smith',
    instructorAvatar: '/assets/img/avatar/avatar-2.jpg',
    tags: ['Digital Marketing', 'SEO', 'Social Media', 'Email Marketing'],
    learningOutcomes: [
      'Create effective marketing strategies',
      'Optimize websites for search engines',
      'Run successful social media campaigns',
      'Build email marketing funnels',
      'Measure and analyze marketing performance',
    ],
    requirements: [
      'No marketing experience required',
      'Basic computer skills',
      'Access to social media platforms',
    ],
    syllabus: [
      {
        id: 'section-1',
        title: 'Marketing Fundamentals',
        duration: 8,
        lessons: [
          {
            id: 'lesson-1-1',
            title: 'Introduction to Digital Marketing',
            duration: 18,
            type: 'video',
            isPreview: true,
          },
        ],
      },
    ],
    isPublished: true,
    isFeatured: false,
    createdAt: '2024-01-25T13:00:00Z',
    updatedAt: '2024-02-05T10:15:00Z',
  },
];
