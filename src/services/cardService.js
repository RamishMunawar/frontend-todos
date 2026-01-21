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

// Auth API calls
export const authService = {
    register: async (name, email, password) => {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });
        return handleResponse(response);
    },

    login: async (email, password) => {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        return handleResponse(response);
    },

    getMe: async () => {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
            method: 'GET',
            headers: getHeaders()
        });
        return handleResponse(response);
    }
};

// Card API calls
export const cardService = {
    // Get all cards with filters
    getCards: async (params = {}) => {
        const queryParams = new URLSearchParams();
        
        if (params.page) queryParams.append('page', params.page);
        if (params.limit) queryParams.append('limit', params.limit);
        if (params.search) queryParams.append('search', params.search);
        if (params.status) queryParams.append('status', params.status);
        if (params.priority) queryParams.append('priority', params.priority);
        if (params.sortBy) queryParams.append('sortBy', params.sortBy);
        if (params.sortOrder) queryParams.append('sortOrder', params.sortOrder);

        const url = `${API_BASE_URL}/cards${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
        
        const response = await fetch(url, {
            method: 'GET',
            headers: getHeaders()
        });
        return handleResponse(response);
    },

    // Get single card
    getCard: async (id) => {
        const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
            method: 'GET',
            headers: getHeaders()
        });
        return handleResponse(response);
    },

    // Create card
    createCard: async (cardData) => {
        const response = await fetch(`${API_BASE_URL}/cards`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(cardData)
        });
        return handleResponse(response);
    },

    // Update card
    updateCard: async (id, cardData) => {
        const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(cardData)
        });
        return handleResponse(response);
    },

    // Delete card
    deleteCard: async (id) => {
        const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        return handleResponse(response);
    }
};
