// API Base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || `HTTP error! status: ${response.status}`);
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

// Auth API
export const authAPI = {
    login: (email, password) =>
        apiCall('/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        }),
};

// User API
export const userAPI = {
    getAll: () => apiCall('/users'),

    getById: (id) => apiCall(`/users/${id}`),

    create: (userData) =>
        apiCall('/users', {
            method: 'POST',
            body: JSON.stringify(userData),
        }),

    update: (id, userData) =>
        apiCall(`/users/${id}`, {
            method: 'PUT',
            body: JSON.stringify(userData),
        }),

    delete: (id) =>
        apiCall(`/users/${id}`, {
            method: 'DELETE',
        }),
};

// Sewa API
export const sewaAPI = {
    getAll: () => apiCall('/sewa'),

    getById: (id) => apiCall(`/sewa/${id}`),

    getPending: () => apiCall('/sewa/pending'),

    getMyPengajuan: (userId) => apiCall(`/sewa/my-pengajuan?user_id=${userId}`),

    create: (sewaData) =>
        apiCall('/sewa', {
            method: 'POST',
            body: JSON.stringify(sewaData),
        }),

    update: (id, sewaData) =>
        apiCall(`/sewa/${id}`, {
            method: 'PUT',
            body: JSON.stringify(sewaData),
        }),

    delete: (id) =>
        apiCall(`/sewa/${id}`, {
            method: 'DELETE',
        }),

    approve: (id, approvedBy, keterangan) =>
        apiCall(`/sewa/${id}/approve`, {
            method: 'POST',
            body: JSON.stringify({ approved_by: approvedBy, keterangan }),
        }),

    reject: (id, approvedBy, keterangan) =>
        apiCall(`/sewa/${id}/reject`, {
            method: 'POST',
            body: JSON.stringify({ approved_by: approvedBy, keterangan }),
        }),
};

// Alat API
