// Export only working mock handlers
export { authHandlers } from './auth.handlers';
export { blogHandlers } from './blogs.handlers';
// TODO: Convert remaining handlers to MSW format
// export { courseHandlers } from './course.handlers';
// export { userHandlers } from './user.handlers';
// export { paymentHandlers } from './payment.handlers';
// export { instructorHandlers } from './instructor.handlers';
// export { adminHandlers } from './admin.handlers';

// Combine working handlers only
import { authHandlers } from './auth.handlers';
import { blogHandlers } from './blogs.handlers';

export const handlers = [
  ...authHandlers,
  ...blogHandlers,
  // TODO: Add other handlers once converted to MSW format
  // ...courseHandlers,
  // ...userHandlers,
  // ...paymentHandlers,
  // ...instructorHandlers,
  // ...adminHandlers,
];
