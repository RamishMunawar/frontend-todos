const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Get auth token from localStorage
const getAuthToken = () => {
    return localStorage.getItem('token');
};

// Get headers with auth token
const getHeaders = () => {
    const token = getAuthToken();
    return {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` })
    };
};

// Handle API response
const handleResponse = async (response) => {
    let data;
    try {
        data = await response.json();
    } catch (error) {
        throw new Error('Invalid response from server');
    }
    
    if (!response.ok) {
        const errorMessage = data.message || data.error || 'An error occurred';
        throw new Error(errorMessage);
    }
    
    return data;
};

// Admin API calls
export const adminService = {
    // Get all users
    getAllUsers: async () => {
        const response = await fetch(`${API_BASE_URL}/admin/users`, {
            method: 'GET',
            headers: getHeaders()
        });
        return handleResponse(response);
    },

    // Get all cards (all users)
    getAllCards: async (params = {}) => {
        const queryParams = new URLSearchParams();
        
        if (params.page) queryParams.append('page', params.page);
        if (params.limit) queryParams.append('limit', params.limit);
        if (params.search) queryParams.append('search', params.search);
        if (params.status) queryParams.append('status', params.status);
        if (params.priority) queryParams.append('priority', params.priority);
        if (params.userId) queryParams.append('userId', params.userId);
        if (params.sortBy) queryParams.append('sortBy', params.sortBy);
        if (params.sortOrder) queryParams.append('sortOrder', params.sortOrder);

        const url = `${API_BASE_URL}/admin/cards${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
        
        const response = await fetch(url, {
            method: 'GET',
            headers: getHeaders()
        });
        return handleResponse(response);
    },

    // Update user role
    updateUserRole: async (userId, role) => {
        const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/role`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify({ role })
        });
        return handleResponse(response);
    },

    // Delete user
    deleteUser: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        return handleResponse(response);
    }
};
