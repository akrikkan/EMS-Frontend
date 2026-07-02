// Import Axios
import axios from 'axios'

// Create Axios instance
const apiClient = axios.create({
  // Set API base URL
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',

  // Set request timeout
  timeout: 15000,

  // Configure default request headers
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Handle API responses and errors
apiClient.interceptors.response.use(
  // Return successful response
  (response) => response,

  // Normalize API errors
  (error) => {
    const normalized = {
      status: false,
      message: error.response?.data?.message || 'An unexpected error occurred.',
      errors: error.response?.data?.errors || null,
      httpStatus: error.response?.status || null,
    }

    return Promise.reject(normalized)
  }
)

// Export API client
export default apiClient