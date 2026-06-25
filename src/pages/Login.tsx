import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { Spinner } from '@/components/ui/spinner'
import { ShieldCheck, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { loginSchema, type LoginFormData } from '@/lib/validations'
import { useState } from 'react'
import { toast } from 'sonner'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState<string>('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      setAuthError('')
      await login(data.email, data.password)
      toast.success('Welcome back!')
      navigate('/dashboard')
    } catch (error: any) {
      console.error('Login error:', error)
      
      // Handle Firebase auth errors
      const errorMessage = error.code
        ? getFirebaseErrorMessage(error.code)
        : 'Failed to login. Please try again.'
      
      setAuthError(errorMessage)
      toast.error(errorMessage)
    }
  }

  const getFirebaseErrorMessage = (code: string): string => {
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'Invalid email or password'
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later.'
      case 'auth/user-disabled':
        return 'This account has been disabled.'
      case 'auth/network-request-failed':
        return 'Network error. Please check your connection.'
      default:
        return 'An error occurred. Please try again.'
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-3 sm:px-4 py-4">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center mb-3 sm:mb-4">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-primary/10 flex items-center justify-center glow-border animate-glow">
              <ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-1 sm:mb-2">DEMONOID</h1>
          <p className="text-xs sm:text-sm text-muted-foreground">Make Your Own Rules</p>
        </div>

        {/* Login Card */}
        <Card className="glass border-primary/20">
          <CardHeader className="space-y-1 p-4 sm:p-6">
            <CardTitle className="text-xl sm:text-2xl text-center">Admin Login</CardTitle>
            <CardDescription className="text-xs sm:text-sm text-center">
              Enter your credentials to access the dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6">
            {/* Auth Error Banner */}
            {authError && (
              <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-destructive">{authError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">
              {/* Email Field */}
              <FormField name="email">
                <FormItem>
                  <FormLabel htmlFor="email" className="text-xs sm:text-sm">Email</FormLabel>
                  <FormControl>
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@demonoid.com"
                      className={`bg-secondary/50 text-xs sm:text-sm ${errors.email ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                      disabled={isSubmitting}
                      {...register('email')}
                    />
                  </FormControl>
                  {errors.email && (
                    <FormMessage className="text-xs">{errors.email.message}</FormMessage>
                  )}
                </FormItem>
              </FormField>

              {/* Password Field */}
              <FormField name="password">
                <FormItem>
                  <FormLabel htmlFor="password" className="text-xs sm:text-sm">Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        className={`bg-secondary/50 pr-10 text-xs sm:text-sm ${errors.password ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                        disabled={isSubmitting}
                        {...register('password')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        tabIndex={-1}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </FormControl>
                  {errors.password && (
                    <FormMessage className="text-xs">{errors.password.message}</FormMessage>
                  )}
                </FormItem>
              </FormField>

              {/* Forgot Password Link */}
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-xs sm:text-sm text-primary hover:underline transition-colors"
                  tabIndex={isSubmitting ? -1 : 0}
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-black font-semibold transition-all text-xs sm:text-sm py-2 sm:py-2.5"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Spinner size="sm" />
                    Signing in...
                  </span>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs sm:text-sm text-muted-foreground mt-3 sm:mt-4">
          © 2026 DEMONOID. All rights reserved.
        </p>
      </div>
    </div>
  )
}
