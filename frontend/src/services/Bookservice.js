import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://localhost:7004/api/book",
  withCredentials: false,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  throw error;
});

const bookService = {
  getBooks: () => {
    try {
      return axiosInstance.get("/all");
    } catch (error) {
      console.error("Error fetching books:", error);
      throw error;
    }
  },

  searchBooks: (keyword) => {
    try {
      return axiosInstance.get(`/search/${keyword}`);
    } catch (error) {
      console.error("Error searching books:", error);
      throw error;
    }
  },

  deleteBook: (bookId) => {
        return axiosInstance.delete(`/${bookId}`);
      },

  
      
  updateBook: (bookId, payload) => {
    return axiosInstance.put(`/${bookId}`, payload);
  },

  createBook: (bookData) => {
   
    return axiosInstance.post("", bookData); 
  },

  getBookById: (bookId) => {
    try {
      return axiosInstance.get(`/${bookId}`);
    } catch (error) {
      console.error("Error fetching book details:", error);
      throw error;
    }
  },
  
  getallBooksAdmin: () => {
    try {
      return axiosInstance.get("/all");
    } catch (error) {
      console.error("Error fetching all books for admin:", error);
      throw error;
    }
  },
};

export default bookService;
