// Homework Module TypeScript Interfaces

export interface HomeworkPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  total_sessions: number;
  hours_per_session: number;
  features: string[];
  is_active: boolean;
  display_order: number;
  terms_and_conditions?: string;
  created_at: string;
  updated_at: string;
}

export interface HomeworkBooking {
  id: string;
  user_id: string;
  package_id: string;
  package_snapshot: HomeworkPackage;
  grade_level: 'elementary' | 'middle' | 'high' | 'college';
  subject: 'math' | 'english' | 'science' | 'history' | 'sat_act' | 'other';
  needs_test_prep: boolean;
  preferred_days: string[];
  additional_notes?: string;
  total_sessions: number;
  remaining_sessions: number;
  status: 'active' | 'expired' | 'cancelled' | 'completed';
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  payment_intent_id: string;
  amount_paid: number;
  currency: string;
  activated_at: string;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface HomeworkSlot {
  id: string;
  room_type: 'math' | 'english' | 'science' | 'sat_act';
  room_name: string;
  tutor_id?: string;
  tutor_name?: string;
  slot_date: string; // YYYY-MM-DD format
  start_time: string; // HH:MM format
  end_time: string; // HH:MM format
  duration_hours: string;
  timezone: string;
  max_students: number;
  current_bookings: number;
  available_spots: number;
  is_available: boolean;
  is_recurring: boolean;
  recurring_pattern?: string;
  zoom_meeting_id?: string;
  zoom_password?: string;
  session_description?: string;
  created_at: string;
  updated_at: string;
}

export interface HomeworkEnrollment {
  id: string;
  user_id: string;
  homework_booking_id: string;
  slot_id: string;
  slot_details: HomeworkSlot;
  booking_details: HomeworkBooking;
  student_notes?: string;
  tutor_notes?: string;
  status: 'scheduled' | 'confirmed' | 'attended' | 'missed' | 'cancelled';
  session_rating?: number; // 1-5 rating
  attendance_marked_at?: string;
  zoom_join_url?: string;
  zoom_password?: string;
  enrolled_at: string;
  updated_at: string;
}

export interface HomeworkStats {
  total_bookings: number;
  active_bookings: number;
  total_sessions_purchased: number;
  sessions_completed: number;
  sessions_remaining: number;
  attendance_rate: number; // percentage
  average_rating: number; // 1-5 scale
  total_spent: number;
  currency: string;
  subjects_studied: string[];
  upcoming_sessions: number;
  next_session?: {
    date: string;
    time: string;
    room_name: string;
    subject: string;
  };
  recent_activity: {
    type: 'enrollment' | 'attendance' | 'cancellation';
    description: string;
    date: string;
  }[];
  performance_by_subject: {
    subject: string;
    sessions_attended: number;
    average_rating: number;
  }[];
}

// API Request/Response interfaces
export interface CreateHomeworkBookingRequest {
  package_id: string;
  grade_level: 'elementary' | 'middle' | 'high' | 'college';
  subject: 'math' | 'english' | 'science' | 'history' | 'sat_act' | 'other';
  needs_test_prep?: boolean;
  preferred_days?: string[];
  additional_notes?: string;
  payment_method_id: string;
}

export interface CreateHomeworkBookingResponse {
  success: boolean;
  data: {
    booking: HomeworkBooking;
    payment_details: {
      payment_intent_id: string;
      amount: number;
      currency: string;
      status: string;
    };
  };
  message: string;
}

export interface EnrollInSessionRequest {
  homework_booking_id: string;
  slot_id: string;
  student_notes?: string;
}

export interface EnrollInSessionResponse {
  success: boolean;
  data: {
    enrollment: HomeworkEnrollment;
    updated_booking: HomeworkBooking;
  };
  message: string;
}

export interface UpdateEnrollmentRequest {
  student_notes?: string;
  session_rating?: number; // 1-5 rating
}

export interface HomeworkSlotFilters {
  room_type?: 'math' | 'english' | 'science' | 'sat_act';
  date?: string; // YYYY-MM-DD format
  start_date?: string;
  end_date?: string;
}

export interface HomeworkEnrollmentFilters {
  status?: 'scheduled' | 'confirmed' | 'attended' | 'missed' | 'cancelled';
  upcoming?: boolean;
}

// Error interfaces
export interface HomeworkApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
}

// Generic API Response
export interface HomeworkApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  message?: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    has_next?: boolean;
  };
}