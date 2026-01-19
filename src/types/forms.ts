// Types pour les formulaires

import { z } from 'zod'

// ============================================
// Schémas de Validation Zod
// ============================================

// Authentification
export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
})

export const signupSchema = z.object({
  firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  confirmPassword: z.string(),
  role: z.enum(['student', 'instructor']).optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
})

// Cours
export const courseSchema = z.object({
  title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères'),
  shortDescription: z.string().min(10, 'La description courte doit contenir au moins 10 caractères'),
  description: z.string().min(20, 'La description doit contenir au moins 20 caractères'),
  categoryId: z.number().positive('Veuillez sélectionner une catégorie'),
  subCategoryId: z.number().optional(),
  language: z.string().optional(),
  level: z.string().optional(),
  price: z.number().min(0, 'Le prix doit être positif'),
  discountFlag: z.boolean().optional(),
  discountedPrice: z.number().optional(),
  isFreeCourse: z.boolean().optional(),
  status: z.enum(['draft', 'active', 'pending']),
  thumbnail: z.string().url().optional().or(z.literal('')),
  videoUrl: z.string().url().optional().or(z.literal('')),
})

// Leçon
export const lessonSchema = z.object({
  title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères'),
  courseId: z.number().positive(),
  sectionId: z.number().positive(),
  lessonType: z.enum([
    'video',
    'youtube',
    'vimeo',
    'amazon-s3',
    'academy-cloud',
    'document',
    'audio',
    'image',
    'text',
    'iframe',
    'quiz',
    'scorm',
  ]),
  videoUrl: z.string().optional(),
  duration: z.string().optional(),
  summary: z.string().optional(),
  order: z.number().min(0),
  status: z.enum(['publish', 'draft']),
  displayAfterDays: z.number().min(0).optional(),
})

// Quiz
export const quizSchema = z.object({
  title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères'),
  courseId: z.number().positive(),
  sectionId: z.number().positive(),
  lessonId: z.number().positive(),
  duration: z.number().positive('La durée doit être positive'),
  totalMarks: z.number().positive('Le total des points doit être positif'),
  passingMarks: z.number().min(0, 'Les points de passage doivent être positifs'),
  order: z.number().min(0),
})

// Question de Quiz
export const quizQuestionSchema = z.object({
  quizId: z.number().positive(),
  title: z.string().min(3, 'La question doit contenir au moins 3 caractères'),
  type: z.enum(['multiple_choice', 'single_choice', 'fill_in_the_blank']),
  numberOfOptions: z.number().min(2, 'Il doit y avoir au moins 2 options'),
  options: z.array(z.string()).min(2, 'Il doit y avoir au moins 2 options'),
  correctAnswers: z.array(z.string()).min(1, 'Il doit y avoir au moins une réponse correcte'),
  order: z.number().min(0),
})

// Profil Utilisateur
export const profileSchema = z.object({
  firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  mobile: z.string().optional(),
  biography: z.string().optional(),
  skills: z.string().optional(),
  socialLinks: z.object({
    facebook: z.string().url().optional().or(z.literal('')),
    twitter: z.string().url().optional().or(z.literal('')),
    linkedin: z.string().url().optional().or(z.literal('')),
    youtube: z.string().url().optional().or(z.literal('')),
    website: z.string().url().optional().or(z.literal('')),
  }).optional(),
})

// Changement de Mot de Passe
export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Le mot de passe actuel est requis'),
  newPassword: z.string().min(6, 'Le nouveau mot de passe doit contenir au moins 6 caractères'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
})

// Paiement
export const paymentSchema = z.object({
  courseId: z.number().positive(),
  amount: z.number().positive(),
  paymentMethod: z.enum(['stripe', 'paypal', 'razorpay', 'offline']),
  couponCode: z.string().optional(),
})

// Code Promo
export const couponSchema = z.object({
  code: z.string().min(3, 'Le code doit contenir au moins 3 caractères'),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.number().positive('La valeur de réduction doit être positive'),
  expiryDate: z.string().optional(),
  maxUses: z.number().positive().optional(),
  courseIds: z.array(z.number()).optional(),
})

// Blog
export const blogPostSchema = z.object({
  title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères'),
  content: z.string().min(20, 'Le contenu doit contenir au moins 20 caractères'),
  blogCategoryId: z.number().positive('Veuillez sélectionner une catégorie'),
  tags: z.string().optional(),
  metaKeywords: z.string().optional(),
  metaDescription: z.string().optional(),
  status: z.number().min(0).max(1),
  blogImage: z.string().url().optional().or(z.literal('')),
})

// Commentaire
export const commentSchema = z.object({
  blogId: z.number().positive(),
  comment: z.string().min(1, 'Le commentaire ne peut pas être vide'),
})

// Avis de Cours
export const courseReviewSchema = z.object({
  courseId: z.number().positive(),
  rating: z.number().min(1).max(5, 'La note doit être entre 1 et 5'),
  comment: z.string().optional(),
})

// Contact
export const contactSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Le sujet doit contenir au moins 3 caractères'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
})

// ============================================
// Types Inférés depuis les Schémas
// ============================================

export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
export type CourseFormData = z.infer<typeof courseSchema>
export type LessonFormData = z.infer<typeof lessonSchema>
export type QuizFormData = z.infer<typeof quizSchema>
export type QuizQuestionFormData = z.infer<typeof quizQuestionSchema>
export type ProfileFormData = z.infer<typeof profileSchema>
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>
export type PaymentFormData = z.infer<typeof paymentSchema>
export type CouponFormData = z.infer<typeof couponSchema>
export type BlogPostFormData = z.infer<typeof blogPostSchema>
export type CommentFormData = z.infer<typeof commentSchema>
export type CourseReviewFormData = z.infer<typeof courseReviewSchema>
export type ContactFormData = z.infer<typeof contactSchema>
