import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  pagination?: {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
}

export interface PaginationParams {
  page?: number;
  per_page?: number;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    display_name?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    last_login_at?: string;
  };
  token: string;
  refresh_token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  display_name?: string;
}

class ApiClient {
  private client: AxiosInstance;
  private refreshTokenPromise: Promise<string> | null = null;
  private isRefreshing = false;

  constructor(baseURL: string = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1') {
    this.client = axios.create({
      baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor for auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling and token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as any;

        // Handle 401 errors (authentication failures)
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          // Check if this is a token refresh request to avoid infinite loops
          if (originalRequest.url?.includes('/auth/refresh')) {
            this.handleAuthError('Your session has expired. Please log in again.');
            return Promise.reject(error);
          }

          // Try to refresh the token
          try {
            const newToken = await this.refreshToken();
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            this.handleAuthError('Your session has expired. Please log in again.');
            return Promise.reject(refreshError);
          }
        }

        // Handle other errors
        this.handleApiError(error);
        return Promise.reject(error);
      }
    );
  }

  private async refreshToken(): Promise<string> {
    if (this.refreshTokenPromise) {
      return this.refreshTokenPromise;
    }

    if (this.isRefreshing) {
      // Wait for the current refresh to complete
      return new Promise((resolve, reject) => {
        const checkRefresh = () => {
          if (!this.isRefreshing) {
            const token = localStorage.getItem('auth_token');
            if (token) {
              resolve(token);
            } else {
              reject(new Error('Token refresh failed'));
            }
          } else {
            setTimeout(checkRefresh, 100);
          }
        };
        checkRefresh();
      });
    }

    this.isRefreshing = true;
    this.refreshTokenPromise = (async () => {
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        const response = await axios.post(`${this.client.defaults.baseURL}/auth/refresh`, {
          refresh_token: refreshToken,
        });

        const { token } = response.data.data;
        localStorage.setItem('auth_token', token);
        
        return token;
      } catch (error) {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
        throw error;
      } finally {
        this.refreshTokenPromise = null;
        this.isRefreshing = false;
      }
    })();

    return this.refreshTokenPromise;
  }

  private handleAuthError(message: string = 'Authentication failed') {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    
    // Dispatch a custom event that components can listen to
    window.dispatchEvent(new CustomEvent('auth:logout', { 
      detail: { message } 
    }));
    
    // Redirect to login page
    if (window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
  }

  private handleApiError(error: AxiosError) {
    const status = error.response?.status;
    const errorMessage = this.getErrorMessage(error);

    // Log the error for debugging
    console.error('API Error:', {
      status,
      message: errorMessage,
      url: error.config?.url,
      method: error.config?.method,
    });

    // Dispatch error event for global handling
    window.dispatchEvent(new CustomEvent('api:error', {
      detail: { status, message: errorMessage, error }
    }));
  }

  private getErrorMessage(error: AxiosError): string {
    if (error.response?.data && typeof error.response.data === 'object' && 'error' in error.response.data) {
      return (error.response.data as any).error;
    }

    const status = error.response?.status;
    switch (status) {
      case 400:
        return 'Invalid request. Please check your input.';
      case 401:
        return 'Authentication required. Please log in.';
      case 403:
        return 'You do not have permission to perform this action.';
      case 404:
        return 'The requested resource was not found.';
      case 422:
        return 'Validation error. Please check your input.';
      case 429:
        return 'Too many requests. Please try again later.';
      case 500:
        return 'Server error. Please try again later.';
      case 502:
      case 503:
      case 504:
        return 'Service temporarily unavailable. Please try again later.';
      default:
        return error.message || 'An unexpected error occurred.';
    }
  }

  private handleResponse<T>(response: AxiosResponse<ApiResponse<T>>): T {
    const { data } = response;
    if (!data.success) {
      throw new Error(data.error || 'Unknown error occurred');
    }
    return data.data!;
  }

  private handleResponseWithPagination<T>(
    response: AxiosResponse<ApiResponse<T>>
  ): { data: T; pagination?: ApiResponse<T>['pagination'] } {
    const { data: responseData } = response;
    if (!responseData.success) {
      throw new Error(responseData.error || 'Unknown error occurred');
    }
    return {
      data: responseData.data!,
      pagination: responseData.pagination,
    };
  }

  // Auth methods
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await this.client.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
    const authData = this.handleResponse(response);
    
    // Store tokens
    localStorage.setItem('auth_token', authData.token);
    localStorage.setItem('refresh_token', authData.refresh_token);
    
    return authData;
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await this.client.post<ApiResponse<AuthResponse>>('/auth/register', userData);
    const authData = this.handleResponse(response);
    
    // Store tokens
    localStorage.setItem('auth_token', authData.token);
    localStorage.setItem('refresh_token', authData.refresh_token);
    
    return authData;
  }

  async logout(logoutFromAllDevices: boolean = false): Promise<void> {
    const refreshToken = localStorage.getItem('refresh_token');
    
    try {
      if (logoutFromAllDevices) {
        // Logout from all devices by not sending refresh token
        await this.client.post('/auth/logout', {});
      } else {
        // Normal logout with refresh token
        await this.client.post('/auth/logout', { refresh_token: refreshToken });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('refresh_token');
    }
  }

  async getCurrentUser(): Promise<AuthResponse['user']> {
    const response = await this.client.get<ApiResponse<AuthResponse['user']>>('/auth/me');
    return this.handleResponse(response);
  }

  // Generic CRUD methods
  async get<T>(url: string, params?: Record<string, any>): Promise<T> {
    const response = await this.client.get<ApiResponse<T>>(url, { params });
    return this.handleResponse(response);
  }

  async getWithPagination<T>(
    url: string,
    params?: Record<string, any> & PaginationParams
  ): Promise<{ data: T; pagination?: ApiResponse<T>['pagination'] }> {
    const response = await this.client.get<ApiResponse<T>>(url, { params });
    return this.handleResponseWithPagination(response);
  }

  async post<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.post<ApiResponse<T>>(url, data);
    return this.handleResponse(response);
  }

  async put<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.put<ApiResponse<T>>(url, data);
    return this.handleResponse(response);
  }

  async delete<T>(url: string): Promise<T> {
    const response = await this.client.delete<ApiResponse<T>>(url);
    return this.handleResponse(response);
  }

  // File upload
  async uploadFile<T>(url: string, file: File, fieldName: string = 'file'): Promise<T> {
    const formData = new FormData();
    formData.append(fieldName, file);
    
    const response = await this.client.post<ApiResponse<T>>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return this.handleResponse(response);
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  // Get stored token
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }
}

export const apiClient = new ApiClient();
export default apiClient;