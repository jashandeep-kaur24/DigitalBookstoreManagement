import axios from 'axios';

const API_URL = 'https://localhost:7004/api/User';

const authService = {
  login: async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/login`, { email, password });
      if (response.data.token) {
        
        const user = JSON.parse(atob(response.data.token.split('.')[1]));
       
        localStorage.setItem('token', response.data.token);
        console.log('Decoded user from token:', user);
        localStorage.setItem('user', JSON.stringify({
          email: user.email,
          name: user.unique_name,
          role: user.role,
          userId: user.nameid
        }));
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  register: async (userData) => {
    try {
      const response = await axios.post(`${API_URL}/register`, userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  isTokenValid: () => {
    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp * 1000; 
      return Date.now() < expiry;
    } catch (e) {
      return false;
    }
  },

  getCurrentUser: () => {
    if (!authService.isTokenValid()) {
      authService.logout();
      return null;
    }
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user?.role === 'admin';
  },

  getAllUsers: async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/all`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching all users:', error);
      throw error;
    }
  },
  
  updateUser: async (userPayload) => {
    try {
      const token = localStorage.getItem('token');
      const headers = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      };
      const res = await axios.put(`${API_URL}/update`, userPayload, { headers });
      return res.data;
    } catch (err) {
      throw err;
    }
  } 
};

export default authService;