import { setupWorker } from 'msw/browser';
import { authHandlers } from '../../mocks/handlers/auth.handlers';
import { blogHandlers } from '../../mocks/handlers/blogs.handlers';

// Start with working handlers (others need MSW format conversion)
const handlers = [
  ...authHandlers,
  ...blogHandlers,
  // TODO: Convert other handlers to MSW format
  // ...courseHandlers,
  // ...userHandlers,
  // ...paymentHandlers,
  // ...instructorHandlers,
  // ...adminHandlers,
];

// Setup the worker with handlers
export const worker = setupWorker(...handlers);

// Enable API mocking for development
if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
  console.log('🔧 MSW: Mock Service Worker enabled with Auth & Blog handlers');
}
