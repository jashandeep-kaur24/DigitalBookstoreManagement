import axios from 'axios';

const API_BASE_URL = 'https://localhost:7004/api/review';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json'
  }
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

const reviewService = {
  addReview: async (review) => {
    const payload = typeof review === 'object' ? review : { title: review };
    const body = {
      Title: payload.title ?? payload.Title,
      Rating: payload.rating ?? payload.Rating,
      Comment: payload.comment ?? payload.Comment ?? ''
    };

    console.debug('ReviewService.addReview -> body:', body);

    return axiosInstance.post('/add', body);
  },

  getReviewsByBook: async (bookName) => {
    return axiosInstance.get(`/book/${encodeURIComponent(bookName)}`);
  },

  getReviewsByKeyword: async (word) => {
    return axiosInstance.get(`/keyword/${encodeURIComponent(word)}`);
  },


  deleteReview: async (reviewId) => {
    console.log('ReviewService.deleteReview -> reviewId:', reviewId);
    return axiosInstance.delete(`/delete/${reviewId}`);
  },

  getAllReviews: async () => {
    return axiosInstance.get(`/GetAll`);
  },


  getReviewById: async (reviewId) => {
    return axiosInstance.get(`/GetById/${reviewId}`);
  },

  getReviewsByUser: async (userId) => {
    return axiosInstance.get(`/GetByUserId/${userId}`)
  }
};

export default reviewService;