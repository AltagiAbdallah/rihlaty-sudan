import axios from 'axios';

export const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  login: async (email: string, password: string) => {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
  },
  
  register: async (email: string, password: string, name: string, phone: string) => {
    const { data } = await api.post('/auth/register', { email, password, name, phone });
    return data;
  },
  
  getCurrentUser: async () => {
    const { data } = await api.get('/auth/me');
    return data;
  },
  
  updateProfile: async (profileData: { name?: string; phone?: string; city?: string; avatar?: string }) => {
    const { data } = await api.patch('/auth/profile', profileData);
    return data;
  },
};

// Trips APIs
export const tripsAPI = {
  search: async (from?: string, to?: string, date?: string) => {
    const params = new URLSearchParams();
    if (from) params.append('from', from);
    if (to) params.append('to', to);
    if (date) params.append('date', date);
    
    const { data } = await api.get(`/trips?${params.toString()}`);
    return data;
  },
  
  getById: async (id: string) => {
    const { data } = await api.get(`/trips/${id}`);
    return data;
  },
};

// Bookings APIs
export const bookingsAPI = {
  create: async (tripId: string, seatNumbers: number[], passengerName?: string, passengerPhone?: string) => {
    const { data } = await api.post('/bookings', {
      tripId,
      seatNumbers,
      passengerName,
      passengerPhone,
    });
    return data;
  },
  
  getMyTrips: async () => {
    const { data } = await api.get('/bookings/my-trips');
    return data;
  },
  
  cancel: async (id: string) => {
    const { data } = await api.patch(`/bookings/${id}/cancel`);
    return data;
  },
  
  submitPaymentProof: async (bookingId: string, paymentUrl: string) => {
    const { data } = await api.patch(`/bookings/${bookingId}/payment`, { paymentUrl });
    return data;
  },
};

// Admin APIs (only for admin users)
export const adminAPI = {
  createTrip: async (tripData: any) => {
    const { data } = await api.post('/admin/trips', tripData);
    return data;
  },
  
  getStats: async () => {
    const { data } = await api.get('/admin/dashboard/stats');
    return data;
  },
  
  getAllBookings: async () => {
    const { data } = await api.get('/admin/bookings');
    return data;
  },
  
  confirmBooking: async (id: string) => {
    const { data } = await api.patch(`/admin/bookings/${id}/confirm`);
    return data;
  },

  autoConfirmBookings: async () => {
    const { data } = await api.post('/admin/bookings/auto-confirm');
    return data;
  },

  // ==================== COMPANY ENDPOINTS ====================
  getAllCompanies: async () => {
    const { data } = await api.get('/admin/companies');
    return data;
  },

  createCompany: async (companyData: { name: string; contactPhone: string; logoUrl?: string }) => {
    const { data } = await api.post('/admin/companies', companyData);
    return data;
  },

  deleteCompany: async (id: string) => {
    const { data } = await api.delete(`/admin/companies/${id}`);
    return data;
  },

  // ==================== BUS ENDPOINTS ====================
  getAllBuses: async () => {
    const { data } = await api.get('/admin/buses');
    return data;
  },

  createBus: async (busData: { companyId: string; plateNumber: string; seats: number; type: string }) => {
    const { data } = await api.post('/admin/buses', busData);
    return data;
  },

  deleteBus: async (id: string) => {
    const { data } = await api.delete(`/admin/buses/${id}`);
    return data;
  },
};

// Upload APIs
export const uploadAPI = {
  uploadBusImages: async (files: File[]) => {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });
    
    const { data } = await api.post('/upload/bus/multiple', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },
  
  uploadCompanyLogo: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const { data } = await api.post('/upload/company', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },
  
  uploadUserAvatar: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const { data } = await api.post('/upload/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },
  
  uploadPaymentProof: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const { data } = await api.post('/upload/payment', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },
};

// Contact API
export const contactAPI = {
  submit: async (contactData: { name: string; phone: string; email?: string; subject: string; message: string }) => {
    const { data } = await api.post('/contact', contactData);
    return data;
  },
};

export default api;
