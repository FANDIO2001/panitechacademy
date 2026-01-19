// Types pour les Server Actions

import { ServerActionResult } from './api'
import type {
  LoginFormData,
  SignupFormData,
  CourseFormData,
  LessonFormData,
  ProfileFormData,
  ChangePasswordFormData,
  PaymentFormData,
} from './forms'

// ============================================
// Auth Actions
// ============================================
export type LoginAction = (
  credentials: LoginFormData
) => Promise<ServerActionResult<{ user: any; redirectUrl: string }>>

export type SignupAction = (
  data: SignupFormData
) => Promise<ServerActionResult<{ user: any }>>

export type LogoutAction = () => Promise<ServerActionResult>

export type SocialLoginAction = (
  provider: 'google' | 'facebook' | 'linkedin',
  token: string
) => Promise<ServerActionResult<{ user: any }>>

// ============================================
// Course Actions
// ============================================
export type CreateCourseAction = (
  data: CourseFormData
) => Promise<ServerActionResult<{ courseId: number }>>

export type UpdateCourseAction = (
  courseId: number,
  data: Partial<CourseFormData>
) => Promise<ServerActionResult>

export type DeleteCourseAction = (
  courseId: number
) => Promise<ServerActionResult>

export type EnrollCourseAction = (
  courseId: number
) => Promise<ServerActionResult<{ enrollmentId: number }>>

export type CreateSectionAction = (
  courseId: number,
  title: string,
  order: number
) => Promise<ServerActionResult<{ sectionId: number }>>

export type CreateLessonAction = (
  data: LessonFormData
) => Promise<ServerActionResult<{ lessonId: number }>>

export type UpdateLessonAction = (
  lessonId: number,
  data: Partial<LessonFormData>
) => Promise<ServerActionResult>

// ============================================
// User Actions
// ============================================
export type UpdateProfileAction = (
  data: ProfileFormData
) => Promise<ServerActionResult>

export type ChangePasswordAction = (
  data: ChangePasswordFormData
) => Promise<ServerActionResult>

export type UploadAvatarAction = (
  formData: FormData
) => Promise<ServerActionResult<{ url: string }>>

// ============================================
// Payment Actions
// ============================================
export type CreatePaymentIntentAction = (
  data: PaymentFormData
) => Promise<ServerActionResult<{ clientSecret?: string; orderId?: string }>>

export type ProcessPaymentAction = (
  paymentId: string,
  paymentMethod: string
) => Promise<ServerActionResult<{ success: boolean }>>

export type ApplyCouponAction = (
  couponCode: string,
  courseId: number
) => Promise<ServerActionResult<{ discount: number; finalAmount: number }>>

// ============================================
// Quiz Actions
// ============================================
export type SubmitQuizAction = (
  quizId: number,
  answers: Record<string, string | string[]>
) => Promise<ServerActionResult<{ resultId: number; score: number; passed: boolean }>>

// ============================================
// Assignment Actions (Addon)
// ============================================
export type SubmitAssignmentAction = (
  assignmentId: number,
  submission: string,
  attachment?: File
) => Promise<ServerActionResult<{ submissionId: number }>>

// ============================================
// Certificate Actions (Addon)
// ============================================
export type GenerateCertificateAction = (
  enrollmentId: number
) => Promise<ServerActionResult<{ certificateId: number; pdfUrl: string }>>

// ============================================
// Blog Actions
// ============================================
export type CreateBlogPostAction = (
  data: any
) => Promise<ServerActionResult<{ postId: number }>>

export type AddCommentAction = (
  blogId: number,
  comment: string
) => Promise<ServerActionResult<{ commentId: number }>>

// ============================================
// Admin Actions
// ============================================
export type CreateUserAction = (
  data: any
) => Promise<ServerActionResult<{ userId: number }>>

export type UpdateUserAction = (
  userId: number,
  data: any
) => Promise<ServerActionResult>

export type DeleteUserAction = (
  userId: number
) => Promise<ServerActionResult>

export type ApproveCourseAction = (
  courseId: number
) => Promise<ServerActionResult>

export type RejectCourseAction = (
  courseId: number,
  reason: string
) => Promise<ServerActionResult>
