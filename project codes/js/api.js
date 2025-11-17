// API Service for Dog Adoption System
const API_BASE_URL = 'http://localhost:3001/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'API request failed');
        }

        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Auth API
export const authAPI = {
    login: async (username, password) => {
        const response = await apiCall('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        });
        
        if (response.success && response.user) {
            // Store user in localStorage
            localStorage.setItem('user', JSON.stringify(response.user));
            return response.user;
        }
        throw new Error(response.error || 'Login failed');
    },

    register: async (username, password, email, role = 'user') => {
        const response = await apiCall('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ username, password, email, role })
        });
        
        if (response.success && response.user) {
            localStorage.setItem('user', JSON.stringify(response.user));
            return response.user;
        }
        throw new Error(response.error || 'Registration failed');
    },

    logout: () => {
        localStorage.removeItem('user');
        localStorage.removeItem('adoptionData');
    },

    getCurrentUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }
};

// Dogs API
export const dogsAPI = {
    getAll: async () => {
        return await apiCall('/dogs');
    },

    getById: async (id) => {
        return await apiCall(`/dogs/${id}`);
    },

    create: async (dogData) => {
        return await apiCall('/dogs', {
            method: 'POST',
            body: JSON.stringify(dogData)
        });
    },

    update: async (id, dogData) => {
        return await apiCall(`/dogs/${id}`, {
            method: 'PUT',
            body: JSON.stringify(dogData)
        });
    }
};

// Adoptions API
export const adoptionsAPI = {
    getAll: async () => {
        return await apiCall('/adoptions');
    },

    getById: async (id) => {
        return await apiCall(`/adoptions/${id}`);
    },

    create: async (adoptionData) => {
        return await apiCall('/adoptions', {
            method: 'POST',
            body: JSON.stringify({
                ...adoptionData,
                createdAt: new Date().toISOString()
            })
        });
    }
};

export default { authAPI, dogsAPI, adoptionsAPI };

