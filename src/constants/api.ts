export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://sowlab.com/assignment';

export const ENDPOINTS = {
    REGISTER: '/user/register',
    LOGIN: '/user/login',
    FORGOT_PASSWORD: '/user/forgot-password',
    VERIFY_OTP: '/user/verify-otp',
    RESET_PASSWORD: '/user/reset-password',
};
