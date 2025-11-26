import axios from "axios";

const API_URL = "https://localhost:7004/api/Order";

const orderAxios = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

orderAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const orderService = {
  placeOrder: async () => {
    try {
      const response = await orderAxios.post("");
      if (!response.data) {
        throw new Error("No response data received");
      }
      return response;
    } catch (error) {
      console.error("Error placing order:", error);
      throw error;
    }
  },

  getUserOrders: async (userId) => {
    try {
      const response = await orderAxios.get(`/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching user orders:", error);
      throw error;
    }
  },

  cancelOrder: async (orderId) => {
    try {
      const response = await orderAxios.post(`/cancel/${orderId}`);
      return response.data;
    } catch (error) {
      console.error("Error canceling order:", error);
      throw error;
    }
  },


  updateOrderStatus: async (orderId, status) => {
    try {
      const response = await orderAxios.put(`/status/${orderId}`, status, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error updating order ${orderId} status:`, error);
      throw error;
    }
  },

  getAllOrders: async () => {
  try {
    const response = await orderAxios.get('/all');
    return response.data;
  } catch (error) {
    console.error('Error fetching all orders:', error);
    throw error;
  }
},

updateOrderStatus: async (orderId, status) => {
  try {
    const response = await orderAxios.put(`/status/${orderId}`, status, {
      headers: {
        'Content-Type': 'application/json' 
      }
    });
    return response.data;
  } catch (error) {
    console.error(`Error updating order ${orderId} status:`, error);
    throw error;
  }
},

  getAllOrders: async () => {
    try {
      const response = await orderAxios.get("/all");
      console.log("All Orders Response:", response);
      return response;
    } catch (error) {
      console.error("Error fetching all orders:", error);
      throw error;
    }
  },
  getOrderById: async (orderId) => {
    try {
      const response = await orderAxios.get(`/${orderId}`);
      console.log("Order by ID Response:", response);
      return response;
    } catch (error) {
      console.error("Error fetching order by ID:", error);
      throw error;
    }
  },
};

export default orderService;
