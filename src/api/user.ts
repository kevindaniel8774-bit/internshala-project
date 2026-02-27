import apiClient from './client';
// Since Swagger docs didn't detail a specific profile endpoint in the snippets,
// defining a generic one or assume user data comes from login.
// For assignment purposes, we often use a `/user/profile` or similar if needed.
// We'll add a placeholder that can be adjusted.

export const getUserProfile = async () => {
    const response = await apiClient.get('/user/profile');
    return response.data;
};
