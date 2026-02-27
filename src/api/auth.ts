import apiClient from './client';
import { ENDPOINTS } from '../constants/api';

export const register = async (data: any) => {
    try {
        const formData = new FormData();

        Object.keys(data).forEach(key => {
            if (key === 'business_hours' || key === 'business_areas') {
                formData.append(key, JSON.stringify(data[key]));
            } else {
                formData.append(key, data[key] === null || data[key] === undefined ? '' : String(data[key]));
            }
        });

        // Debug log to ensure the social_id actually made it into the loop
        console.log('Sending Registration Payload:', data);

        const response = await apiClient.post(ENDPOINTS.REGISTER, formData, {
            headers: {
                Accept: 'application/json',
            }
        });

        console.log('Register Success Response:', response.data);
        return response.data;
    } catch (error: any) {
        console.error('Register API Error:', error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const login = async (data: any) => {
    const response = await apiClient.post(ENDPOINTS.LOGIN, data);
    return response.data;
};

export const forgotPassword = async (data: any) => {
    const response = await apiClient.post(ENDPOINTS.FORGOT_PASSWORD, data);
    return response.data;
};

export const verifyOtp = async (data: any) => {
    const response = await apiClient.post(ENDPOINTS.VERIFY_OTP, data);
    return response.data;
};

export const resetPassword = async (data: any) => {
    const response = await apiClient.post(ENDPOINTS.RESET_PASSWORD, data);
    return response.data;
};
