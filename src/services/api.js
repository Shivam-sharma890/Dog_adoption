import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authAPI = {
  login: async (username, password) => {
    const response = await api.get('/users', {
      params: { username, password },
    });
    const user = response.data.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      // Store user in localStorage
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    }
    throw new Error('Invalid credentials');
  },
  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('adoptionData');
  },
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

// Dogs API
export const dogsAPI = {
  getAll: async () => {
    const response = await api.get('/dogs');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/dogs/${id}`);
    return response.data;
  },
  getByStatus: async (status) => {
    const response = await api.get('/dogs', {
      params: { status },
    });
    return response.data;
  },
  getByBreed: async (breed) => {
    const response = await api.get('/dogs', {
      params: { breed },
    });
    return response.data;
  },
  search: async (searchTerm) => {
    const response = await api.get('/dogs');
    const dogs = response.data;
    return dogs.filter(
      (dog) =>
        dog.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dog.breed.toLowerCase().includes(searchTerm.toLowerCase())
    );
  },
  update: async (id, data) => {
    const response = await api.patch(`/dogs/${id}`, data);
    return response.data;
  },
};

// Adoptions API
export const adoptionsAPI = {
  create: async (adoptionData) => {
    const response = await api.post('/adoptions', {
      ...adoptionData,
      createdAt: new Date().toISOString(),
      status: 'pending',
    });
    return response.data;
  },
  getAll: async () => {
    const response = await api.get('/adoptions');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/adoptions/${id}`);
    return response.data;
  },
  update: async (id, data) => {
    const response = await api.patch(`/adoptions/${id}`, data);
    return response.data;
  },
};

// Invoices API
export const invoicesAPI = {
  create: async (invoiceData) => {
    const response = await api.post('/invoices', invoiceData);
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/invoices/${id}`);
    return response.data;
  },
  getByAdoptionId: async (adoptionId) => {
    const response = await api.get('/invoices', {
      params: { adoptionId },
    });
    return response.data[0];
  },
};

// Dashboard Stats API
export const dashboardAPI = {
  getStats: async () => {
    const dogs = await dogsAPI.getAll();
    const adoptions = await adoptionsAPI.getAll();
    
    const available = dogs.filter((d) => d.status === 'available').length;
    const adopted = dogs.filter((d) => d.status === 'adopted').length;
    const pending = dogs.filter((d) => d.status === 'pending').length;
    
    return {
      available,
      adopted,
      pending,
      totalDogs: dogs.length,
      totalAdoptions: adoptions.length,
    };
  },
};

export default api;


