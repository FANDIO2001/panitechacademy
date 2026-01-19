// Types pour les réponses API et Server Actions

// ============================================
// Réponse API Générique
// ============================================
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
  errors?: Record<string, string[]>
}

// ============================================
// Réponse Paginée
// ============================================
export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// ============================================
// Réponses Spécifiques par Fonctionnalité
// ============================================

// Auth
export interface LoginResponse {
  user: {
    id: number
    email: string
    firstName: string
    lastName: string
    role: string
    image: string | null
  }
  token?: string
}

export interface SignupResponse {
  user: {
    id: number
    email: string
    firstName: string
    lastName: string
  }
  message: string
}

// Courses
export interface CourseListResponse {
  courses: any[] // Course type from database
  total: number
  page: number
  limit: number
}

export interface CourseDetailResponse {
  course: any // Course type from database
  sections: any[] // Section[]
  lessons: any[] // Lesson[]
  instructor: any // User
  reviews: any[] // CourseReview[]
  isEnrolled: boolean
  isInWishlist: boolean
}

// Payments
export interface PaymentIntentResponse {
  clientSecret?: string // Pour Stripe
  orderId?: string // Pour Razorpay
  paymentId?: string
  amount: number
}

export interface PaymentSuccessResponse {
  paymentId: number
  enrollmentId: number
  message: string
}

// Users
export interface UserProfileResponse {
  user: any // User type from database
  enrolledCourses: number
  completedCourses: number
  totalSpent: number
}

// Admin
export interface AdminStatsResponse {
  totalUsers: number
  totalCourses: number
  totalRevenue: number
  totalInstructors: number
  recentEnrollments: number
  pendingCourses: number
}

// ============================================
// Types pour Server Actions
// ============================================

export type ServerActionResult<T = unknown> = 
  | { success: true; data: T; message?: string }
  | { success: false; error: string; errors?: Record<string, string[]> }

// ============================================
// Types pour les Erreurs
// ============================================
export interface ApiError {
  code: string
  message: string
  field?: string
  details?: Record<string, any>
}

// ============================================
// Types pour les Filtres et Recherche
// ============================================
export interface CourseFilters {
  categoryId?: number
  subCategoryId?: number
  level?: string
  language?: string
  priceMin?: number
  priceMax?: number
  rating?: number
  search?: string
  sortBy?: 'newest' | 'popular' | 'price_low' | 'price_high' | 'rating'
  page?: number
  limit?: number
}

export interface UserFilters {
  role?: string
  status?: number
  search?: string
  page?: number
  limit?: number
}

// ============================================
// Types pour les Uploads
// ============================================
export interface UploadResponse {
  url: string
  filename: string
  size: number
  mimeType: string
}

// ============================================
// Types pour les Webhooks
// ============================================
export interface StripeWebhookEvent {
  type: string
  data: {
    object: Record<string, any>
  }
}

export interface RazorpayWebhookEvent {
  event: string
  payload: {
    payment: Record<string, any>
    order: Record<string, any>
  }
}
