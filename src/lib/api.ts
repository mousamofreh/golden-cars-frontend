import axios, { AxiosInstance, AxiosError } from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'

interface ApiResponse<T = any> {
  status: 'success' | 'error'
  message: string
  data: T | null
  errors?: Record<string, string[]>
  meta?: any
}

interface LoginCredentials {
  email: string
  password: string
}

interface RegisterData {
  first_name: string
  last_name: string
  email: string
  phone: string
  password: string
  password_confirmation: string
}

interface User {
  id: number
  first_name: string
  last_name: string
  email: string
  phone: string
  wallet_balance: string
  is_active: boolean
  roles: string[]
  permissions: string[]
  created_at: string
}

interface AuthResponse {
  user: User
  token: string
  token_type: string
  expires_in: number
}

class ApiClient {
  private client: AxiosInstance
  private token: string | null = null

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    })

    // Load token from localStorage if available
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token')
      if (this.token) {
        this.setAuthToken(this.token)
      }
    }

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user')
          window.location.href = '/login'
        }
        return Promise.reject(error)
      }
    )
  }

  setAuthToken(token: string) {
    this.token = token
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`
    localStorage.setItem('auth_token', token)
  }

  clearAuthToken() {
    this.token = null
    delete this.client.defaults.headers.common['Authorization']
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
  }

  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    const response = await this.client.post<ApiResponse<AuthResponse>>(
      '/auth/login',
      credentials
    )
    return response.data
  }

  async register(data: RegisterData): Promise<ApiResponse<User>> {
    const response = await this.client.post<ApiResponse<User>>(
      '/auth/register',
      data
    )
    return response.data
  }

  async getProfile(): Promise<ApiResponse<User>> {
    const response = await this.client.get<ApiResponse<User>>(
      '/auth/profile'
    )
    return response.data
  }

  async logout(): Promise<ApiResponse<null>> {
    const response = await this.client.post<ApiResponse<null>>(
      '/auth/logout'
    )
    this.clearAuthToken()
    return response.data
  }

  async refreshToken(): Promise<ApiResponse<{ token: string; token_type: string; expires_in: number }>> {
    const response = await this.client.post<ApiResponse<{ token: string; token_type: string; expires_in: number }>>(
      '/auth/refresh'
    )
    if (response.data.data?.token) {
      this.setAuthToken(response.data.data.token)
    }
    return response.data
  }

  getClient(): AxiosInstance {
    return this.client
  }
}

export const apiClient = new ApiClient()
export type { ApiResponse, LoginCredentials, RegisterData, User, AuthResponse }
