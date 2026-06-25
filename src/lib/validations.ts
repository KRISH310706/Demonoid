import { z } from 'zod'

// Login validation schema
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
})

export type LoginFormData = z.infer<typeof loginSchema>

// Forgot password validation schema
export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
})

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>

// Password strength checker
export const checkPasswordStrength = (password: string): {
  strength: 'weak' | 'medium' | 'strong'
  score: number
  feedback: string[]
} => {
  let score = 0
  const feedback: string[] = []

  if (password.length >= 8) {
    score += 25
  } else {
    feedback.push('Use at least 8 characters')
  }

  if (password.length >= 12) {
    score += 25
  }

  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
    score += 20
  } else {
    feedback.push('Use both uppercase and lowercase letters')
  }

  if (/\d/.test(password)) {
    score += 15
  } else {
    feedback.push('Include at least one number')
  }

  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    score += 15
  } else {
    feedback.push('Include at least one special character')
  }

  let strength: 'weak' | 'medium' | 'strong' = 'weak'
  if (score >= 70) strength = 'strong'
  else if (score >= 40) strength = 'medium'

  return { strength, score, feedback }
}
