export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  LOCATIONS: '/locations',
  LOCATION_DETAILS: '/locations/:id',
  ONBOARDING: {
    ROOT: '/onboarding',
    ACCOUNT_DETAILS: '/onboarding/account-details',
    VERIFICATION: '/onboarding/verification',
    TAX_VALIDATION: '/onboarding/tax-validation',
  },
} as const;

