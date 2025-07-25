// Response generation utilities for mock APIs
export interface MockResponse {
  status: number;
  data?: any;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp?: string;
  requestId?: string;
}

export const generateMockResponse = (config: Partial<MockResponse>): MockResponse => {
  return {
    status: config.status || 200,
    data: config.data || null,
    message: config.message || '',
    error: config.error || undefined,
    timestamp: new Date().toISOString(),
    requestId: generateRequestId(),
    ...config,
  };
};

// Generate unique request ID
export const generateRequestId = (): string => {
  return 'req_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
};

// Success response templates
export const successResponse = (data: any, message: string = 'Success'): MockResponse => {
  return generateMockResponse({
    status: 200,
    data,
    message,
  });
};

export const createdResponse = (data: any, message: string = 'Created successfully'): MockResponse => {
  return generateMockResponse({
    status: 201,
    data,
    message,
  });
};

// Error response templates
export const badRequestResponse = (message: string, details?: any): MockResponse => {
  return generateMockResponse({
    status: 400,
    error: {
      code: 'BAD_REQUEST',
      message,
      details,
    },
  });
};

export const unauthorizedResponse = (message: string = 'Authentication required'): MockResponse => {
  return generateMockResponse({
    status: 401,
    error: {
      code: 'UNAUTHORIZED',
      message,
    },
  });
};

export const forbiddenResponse = (message: string = 'Access denied'): MockResponse => {
  return generateMockResponse({
    status: 403,
    error: {
      code: 'FORBIDDEN',
      message,
    },
  });
};

export const notFoundResponse = (message: string = 'Resource not found'): MockResponse => {
  return generateMockResponse({
    status: 404,
    error: {
      code: 'NOT_FOUND',
      message,
    },
  });
};

export const conflictResponse = (message: string, details?: any): MockResponse => {
  return generateMockResponse({
    status: 409,
    error: {
      code: 'CONFLICT',
      message,
      details,
    },
  });
};

export const validationErrorResponse = (errors: any[]): MockResponse => {
  return generateMockResponse({
    status: 422,
    error: {
      code: 'VALIDATION_ERROR',
      message: 'Validation failed',
      details: errors,
    },
  });
};

export const serverErrorResponse = (message: string = 'Internal server error'): MockResponse => {
  return generateMockResponse({
    status: 500,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message,
    },
  });
};

// Paginated response template
export const paginatedResponse = (
  data: any[],
  page: number = 1,
  limit: number = 10,
  total: number = data.length
): MockResponse => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = data.slice(startIndex, endIndex);
  
  return generateMockResponse({
    status: 200,
    data: {
      items: paginatedData,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: endIndex < total,
        hasPrev: page > 1,
      },
    },
  });
};
