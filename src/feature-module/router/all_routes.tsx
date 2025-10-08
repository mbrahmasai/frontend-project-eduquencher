import { get } from "http";
import BlogCreateForm from "../blog/blog-create/BlogCreateForm";
import { message } from "antd";
import explore from "../Main/Explore";
import CreateTutorProfile from "../Main/Tutor/createtutorprofile";
import CreateGroupSession from "../Main/Explore/Groupsessions/CreateGroupSession";

export const all_routes = {

   
   
   
    //Home Modules
    homeone: "/index",
    hometwo:"/index-2",
    homethree:"/index-3",
    homefour:"/index-4",
    homefive:"/index-5",
    homesix:"/index-6",

    // API Testing
    apiDemo: "/api-demo",

    // buildpages
    getAccessToken: "/get-access-token",

    //Course Modules
    courseGrid:"/course/course-grid",
    courseList:"/course/course-list",
    courseDetails:"/course/course-details",
    courseDetails2:"/course/course-details-2",
    courseCategory:"/course/course-category",
    courseCategory2:"/course/course-category-2",
    courseCategory3:"/course/course-category-3",
    courseResume:"/course/course-resume",
    courseWatch:"/course/course-watch",
    courseCart:"/course/cart",
    courseCheckout:"/course/checkout",
    addNewCourse:"/course/add-course",

    //Session Modules
    CreateGroupSession: "/tutor/create-groupsession",
  groupSession: "/session/group-session",
  sessionDetails: "/session/details",
  sessionConfirmation: "/session/confirmation",

    //Instructor Modules
    instructorDashboard:'/instructor/instructor-dashboard',
    instructorProfile:'/instructor/instructor-profile',
    instructorCourse:'/instructor/instructor-course',
    instructorCourseGrid:'/instructor/instructor-course-grid',
    instructorAnnouncements:'/instructor/instructor-announcements',
    instructorAssignment:'/instructor/instructor-assignment',
    instructorQuiz:'/instructor/instructor-quiz',
    instructorQuizResult:'/instructor/instructor-quiz-results',
    instructorCertificate:'/instructor/instructor-certificate',
    instructorEarning:'/instructor/instructor-earnings',
    instructorPayout:'/instructor/instructor-payout',
    instructorStatements:'/instructor/instructor-statements',
    instructorMessage:'/instructor/instructor-message',
    instructorTickets:'/instructor/instructor-tickets',
    instructorChangePassword:'/instructor/instructor-change-password',
    instructorPlan:'/instructor/instructor-plans',
    instructorSocialProfiles:'/instructor/instructor-social-profiles',
    instructorLinkedAccounts:'/instructor/instructor-linked-accounts',
    instructorNotification:'/instructor/instructor-notifications',
    instructorIntegrations:'/instructor/instructor-integrations',
    instructorWithdraw:'/instructor/instructor-withdraw',
    instructorWishlist:'/instructor/instructor-withdraw',
    instructorReviews:'/instructor/instructor-withdraw',
    instructorQuizAttempts:'/instructor/instructor-withdraw',
    instructorOrders:'/instructor/instructor-withdraw',
    instructorChat:'/instructor/instructor-withdraw',
    instructorReferral:'/instructor/instructor-withdraw',
    instructorQA:'/instructor/instructor-quiz-questions',
    instructorsettings:'/settings',




    studentDashboard:'/dashboard',
    studentProfile:'/student/student-profile',
    studentsGrid:'/instructor/students',
    studentsDetails:'/instructor/students-details',
    studentsList:'/instructor/student-list',
    studentOrderHistory:'/student/student-order-history',
    studentMessage:'/student/student-messages',
    studentCourses:'/student/student-courses',
    studentCertificates:'/student/student-certificates',
    studentReviews:'/student/student-reviews',
    studentWishlist:'/student/student-wishlist',
    studentQuiz:'/student/student-quiz',
    studentQuizQuestion:'/student/student-quiz-questions',
    studentReferral:'/referrals',
    studentTickets:'/student/student-tickets',
    studentSettings:'/student/settings',
    studentChangePassword:'/student/student-change-password',
    studentSocialProfile:'/student/student-social-profile',
    studentLinkedAccounts:'/student/student-linked-accounts',
    studentNotification:'/student/student-notifications',
    studentBillingAddress:'/student/student-billing-address',

    studentexploretutors: '/student/explore/instructors',

    cart:'/cart',
    login:'/login',
    register:'/register',
    forgotpassword:'/forgot-password',
    setpassowrd:'/set-password',
    otp:'/otp',
    lockscreen:'/lock-screen',
    privacyPolicy: "/pages/privacy-policy",
    termsConditions: "/terms-conditions",
    contactUs: "/pages/contact-us",
    about_us: "/pages/about-us",
    invoices: "/pages/invoices",
    FAQ: "/pages/faq",
    pricingPlan: "/pages/pricing-plan",
    Error404: "/pages/error-404",
    Error500: "/pages/error-500",
    underconstruction: "/pages/under-construction",
    comingSoon: "/pages/coming-soon",
    becomeAnInstructor: "/Become-an-Instructor",
    instructorList:'/pages/instructor-list',

    notification:'/pages/notifications',
    testimonials:'/pages/testimonials',
    


    blogGrid: "/blog/blog-grid",
    blogGrid2: "/blog/blog-2-grid",
    blogGrid3: "/blog/blog-3-grid",
    blogDetails: "/blog/blog-details",
    blogCarousal: "/blog/blog-carousal",
    blogMasonry: "/blog/blog-masonry",
    blogLeftSidebar: "/blog",
    blogRightSidebar: "/blog/blog-right-sidebar",
    blogDetailsLeftSidebar: "/blog/blog-details-left-sidebar",
    blogDetailsRightSidebar: "/blog/blog-details-right-sidebar",
    blogCreateForm: "/blog/blog-create-form",

    // Instructor Details with dynamic id
    instructorGrid:'/explore/tutors',
    instructorDetails:'/pages/instructor-details/:id',
    tutorDetails:'/tutor-details/:id',


    createForum:'/create-forum',
    forumLeftSidebar: "/forum",
    forumDetails: "/forum/forum-details",

    // Main app pages
    message : "/messages",
  
    explore : "/explore",
    requestTutor: "/request-tutor",
    dashboardSettings: "/dashboard/settings",
    questionnaire: "/questionnaire",
    microsoftCourses: "/explore/microsoft-courses",
    mainCourseDetails: "/main/course-details",
    talentlms: "/talentlms",
    calendar: "/calendar",
    eventDetails: "/event/:id",

    // careers
    careers: "/careers",

    // Group sessions
    // groupSession: "/session/group-session",
    // sessionDetails: "/session/details",

    // Tutor
    CreateTutorProfile: "/tutor/create-profile",
    createtutoravailability: "/tutor/create-availability",

    // staticblogs
    staticBlogDetail: "/blog/static-blog-detail",
    staticBlogDetail2: "/blog/static-blog-detail-2",

    // payment
    createPayment: "/payment",
    paymentSuccess: "/payment/success",
    paymentFailure: "/payment/failure",

    // checkout
    checkout: "/checkout",
    stripeCheckout: "/checkout/stripe",
    stripeCheckoutForm: "/checkout/stripe-form",

    // zoom
    videoplayer: "/session",

    // my tutor data
    getallmytutorprofiles: '/my/tutor/profiles',
    getmytutorbookings: '/tutor/bookings',
    getmytutorsessions: '/my/tutor/sessions',
    getmytutoravailability: '/my/tutor/availability',

    // my learner data
    getmylearnerbookings: '/my/learner/bookings',

    // professional
    professionalDashboard: "/professional/dashboard",
    yoodliPaymentPage: "/professional/yoodli-ai/payment",

    // homework help
    homeworkDashboard: "/homework/dashboard",
    homeworkPlans: "/homework/plans",
    homeworkQuestionnaire: "/homework/questionnaire",
    homeworkStats: "/homework/stats",
    homeworkGrid: "/homework/homeworkgrid",
    homeworkMySessions: "/homework/Mysessions",
    homeworkSchedule: "/homework/schedule",
    homeworkMyBookings: "/homework/Mybookings",
  

    // support
    support: "/support",

    // Transactions
    transactions: '/transactions',

    tutordashboard: '/tutor/dashboard',

    suggestedtutors: '/suggested-tutors',

    browsetutor: '/browse-tutors',

    myrecordings: '/files',

    talentlmscourses: '/explore/talent-lms-courses',

    demo:'/demo',
    successpage:'/success',

    tutorsquestionnaireprofiles: '/tutor/profiles',

};
