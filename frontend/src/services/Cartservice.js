import axios from 'axios';

const API_URL = 'https://localhost:7004/api/Cart';

const cartAxios = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

cartAxios.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const cartService = {
    getCart: async () => {
        try {
            const response = await cartAxios.get('');
            return response.data;
        } catch (error) {
            console.error('Error fetching cart:', error);
            throw error;
        }
    },

    addToCart: async (bookId, quantity = 1) => {
        try {
            const response = await cartAxios.post('/add', null, {
                params: { bookId, quantity }
            });
            return response.data;
        } catch (error) {
            console.error('Error adding to cart:', error);
            throw error;
        }
    },

    updateCartItem: async (bookId, quantity) => {
        try {
            const userStr = localStorage.getItem('user');
            const user = userStr ? JSON.parse(userStr) : null;
            const userId = user?.userId;

            console.debug('Updating cart item', { userId, bookId, quantity });

            const response = await cartAxios.put('/update', null, {
                params: { userId, bookId, quantity }
            });
            return response.data;
        } catch (error) {
            console.error('Error updating cart:', error);
            throw error;
        }
    },

    removeFromCart: async (bookId) => {
        try {
            const response = await cartAxios.delete('/remove', {
                params: { bookId }
            });
            return response.data;
        } catch (error) {
            console.error('Error removing from cart:', error);
            throw error;
        }
    },

    clearCart: async () => {
        try {
            const response = await cartAxios.delete('/clear');
            return response.data;
        } catch (error) {
            console.error('Error clearing cart:', error);
            throw error;
        }
    }
};

export default cartService;