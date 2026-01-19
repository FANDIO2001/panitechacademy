// Types générés depuis Prisma
// Ces types seront remplacés par les types générés automatiquement par Prisma
// après exécution de: npm run db:generate

// Types temporaires - seront remplacés par @prisma/client après génération
export type {
  User,
  Role,
  Category,
  Course,
  Section,
  Lesson,
  Question,
  QuizResult,
  Enrol,
  Payment,
  Assignment,
  AssignmentSubmission,
  Certificate,
  CourseBundle,
  Ebook,
  Blog,
  BlogCategory,
  BlogComment,
  CourseReview,
  Coupon,
  LiveClass,
  Notification,
  WatchHistory,
  Setting,
  Addon,
  Note,
  SiteReview,
  Slider,
  Subscriber,
  PaymentGateway,
  Payout,
  Ticket,
  TicketDescription,
} from '@prisma/client'

// Types utilitaires pour les relations
export type UserWithRole = User & {
  role?: Role | null
}

export type CourseWithDetails = Course & {
  category?: Category | null
  creatorUser?: User | null
  sections?: Section[]
  lessons?: Lesson[]
}

export type LessonWithSection = Lesson & {
  section?: Section | null
  course?: Course | null
}

export type EnrollmentWithCourse = Enrol & {
  course?: Course | null
  user?: User | null
}

export type PaymentWithDetails = Payment & {
  user?: User | null
  course?: Course | null
}

// Types pour les enums
export type CourseType = 'online' | 'offline' | 'live' | 'google'
export type LessonStatus = 'publish' | 'draft'
export type NotificationStatus = 'No' | 'Yes'
export type CourseBestSeller = '0' | '1'

// Types pour les champs JSON (stored as strings in MySQL)
export interface UserSocialLinks {
  facebook?: string
  twitter?: string
  linkedin?: string
  youtube?: string
  website?: string
}

export interface PaymentKeys {
  paypal?: {
    production_client_id?: string | null
    production_secret_key?: string | null
  }
  stripe?: {
    public_live_key?: string | null
    secret_live_key?: string | null
  }
  razorpay?: {
    key_id?: string | null
    secret_key?: string | null
  }
}

export interface WatchHistoryData {
  completedLessons?: number[]
  currentLesson?: number
  progress?: number
}

export interface QuizResultData {
  questionId: number
  answer: string | string[]
  isCorrect: boolean
}
