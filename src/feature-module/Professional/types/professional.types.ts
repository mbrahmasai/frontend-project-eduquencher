export interface ProfessionalService {
  id: string;
  title: string;
  description: string;
  icon: string;
  features?: string[];
  features_left?: string[]; // Add this
  features_right?: string[]; // Add this
  summary?: string[];
  redirectUrl: string;
  category: string;
  price: number;
  currency: string;
  billing_type: string;
  active: boolean;
  requires_additional_payment: boolean;
  included_in_professional?: boolean;
}

export interface ApiProfessionalService {
  name: string;
  description: string;
  url: string;
  price: number;
  currency: string;
  billing_type: 'included' | 'one_time';
  active: boolean;
  subscription_details: any;
  requires_additional_payment: boolean;
  included_in_professional?: boolean;
}

export interface ProfessionalServicesResponse {
  success: boolean;
  data: {
    user_subscriptions: Array<{
      name: string;
      subscription_type: string;
      status: string;
      start_date: string;
      trial_end: string;
    }>;
    professional_subscription: {
      active: boolean;
      required_for_services: boolean;
    };
    services: {
      [key: string]: ApiProfessionalService;
    };
  };
}

export interface MyServicesResponse {
  success: boolean;
  data: {
    professional_subscription: {
      active: boolean;
      message: string;
    };
    service_subscriptions: Array<{
      id: string;
      service_type: string;
      status: string;
      amount_paid: number;
      created_at: string;
    }>;
    recent_usage: Array<{
      id: string;
      service_type: string;
      access_details: any;
      accessed_at: string;
    }>;
    available_services: {
      [key: string]: {
        subscribed?: boolean;
        available?: boolean;
        requires_payment?: boolean;
        included_with_professional?: boolean;
        price: number;
      };
    };
  };
}

export interface SubscriptionPlan {
  id: string;
  user_id: string;
  plan_id: string;
  start_date: string;
  end_date: string | null;
  status: string;
  created_at: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  trial_start: string | null;
  trial_end: string | null;
  current_period_start: string | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  cancelled_at: string | null;
  ended_at: string | null;
  name: string;
  price: string;
  currency: string;
  duration_months: number;
  is_active: boolean;
  sequence: number;
  offer_price: string;
  has_offer: boolean;
  subscription_type: string;
  billing_interval: string;
  stripe_price_id: string | null;
  trial_period_days: number;
  is_recurring: boolean;
  features_text: string | null;
}

export interface UserFeature {
  id: string;
  name: string;
}

export interface UserProfile {
  id: string;
  firebase_uid: string;
  email: string;
  role: string;
  tenant_id: string;
  name: string | null;
  created_at: string;
  display_name: string | null;
  photo_url: string | null;
  phone_number: string | null;
  email_verified: boolean;
  firebase_metadata: {
    creationTime: string;
    lastSignInTime: string;
  };
  notification_email: boolean;
  notification_sms: boolean;
  notification_push: boolean;
  profile_visibility: boolean;
  search_visibility: boolean;
  language: string;
  time_zone: string;
  currency: string;
  account_status: string;
  saml_provider_id: string | null;
  saml_name_id: string | null;
  saml_last_login: string | null;
  first_name: string | null;
  last_name: string | null;
  additional_metadata: Record<string, any>;
  date_of_birth: string | null;
  gender: string | null;
  address_line_1: string | null;
  address_line_2: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  subscription_plans: SubscriptionPlan[];
  permissions: any[];
  features: UserFeature[];
}
