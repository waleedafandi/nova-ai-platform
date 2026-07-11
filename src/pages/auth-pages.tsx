'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Check,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

// ──────────────────────────── Animation Variants ────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const floatVariants = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
};

const scaleInVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

// ──────────────────────────── Shared Components ────────────────────────────

function SocialButtons() {
  return (
    <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
      <motion.button
        type="button"
        whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
        whileTap={{ scale: 0.98 }}
        className="flex h-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/70 transition-colors hover:text-white"
        aria-label="Sign in with Google"
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="none">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
      </motion.button>
      <motion.button
        type="button"
        whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
        whileTap={{ scale: 0.98 }}
        className="flex h-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/70 transition-colors hover:text-white"
        aria-label="Sign in with GitHub"
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
        </svg>
      </motion.button>
      <motion.button
        type="button"
        whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
        whileTap={{ scale: 0.98 }}
        className="flex h-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/70 transition-colors hover:text-white"
        aria-label="Sign in with Apple"
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
        </svg>
      </motion.button>
    </motion.div>
  );
}

function Divider() {
  return (
    <motion.div variants={itemVariants} className="relative my-6 flex items-center gap-4">
      <div className="h-px flex-1 bg-white/[0.08]" />
      <span className="text-xs font-medium text-white/40">Or continue with</span>
      <div className="h-px flex-1 bg-white/[0.08]" />
    </motion.div>
  );
}

function GlassCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={cardVariants}
      className={className}
    >
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.05] p-8 backdrop-blur-xl sm:p-10">
        {children}
      </div>
    </motion.div>
  );
}

// ──────────────────────────── Zod Schemas ────────────────────────────

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required').min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

const registerSchema = z
  .object({
    name: z.string().min(1, 'Full name is required').min(2, 'Name must be at least 2 characters'),
    email: z.string().min(1, 'Email is required').email('Please enter a valid email'),
    password: z.string().min(1, 'Password is required').min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    agreeToTerms: z.literal(true, { message: 'You must agree to the terms' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

// ──────────────────────────── Password Strength Hook ────────────────────────────

function usePasswordStrength(password: string) {
  return useMemo(() => {
    if (!password) return { score: 0, checks: { length: false, uppercase: false, number: false, special: false } };
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };
    const score = Object.values(checks).filter(Boolean).length;
    return { score, checks };
  }, [password]);
}

function PasswordStrengthIndicator({ password }: { password: string }) {
  const { score, checks } = usePasswordStrength(password);
  const colors = ['bg-white/20', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: password ? 1 : 0, height: password ? 'auto' : 0 }}
      className="space-y-2 overflow-hidden"
    >
      <div className="flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              i < score ? colors[score] : 'bg-white/10'
            }`}
            animate={i < score ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          />
        ))}
      </div>
      {password && (
        <p className="text-xs text-muted-foreground">
          {labels[score] || 'Too short'}
        </p>
      )}
      <div className="grid grid-cols-2 gap-1">
        {[
          { label: '8+ characters', met: checks.length },
          { label: 'Uppercase', met: checks.uppercase },
          { label: 'Number', met: checks.number },
          { label: 'Special char', met: checks.special },
        ].map((req) => (
          <div key={req.label} className="flex items-center gap-1.5">
            <div
              className={`flex size-4 items-center justify-center rounded-full transition-colors duration-300 ${
                req.met ? 'bg-green-500/20 text-green-500' : 'bg-white/5 text-white/20'
              }`}
            >
              <Check className="size-2.5" />
            </div>
            <span className={`text-xs transition-colors ${req.met ? 'text-white/70' : 'text-white/30'}`}>
              {req.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ──────────────────────────── LOGIN PAGE ────────────────────────────

export function LoginPage() {
  const navigate = useAppStore((s) => s.navigate);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const onSubmit = async (_data: LoginFormData) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    navigate('dashboard');
  };

  return (
    <div className="grid-pattern relative flex min-h-screen items-center justify-center p-4 sm:p-6">
      {/* Subtle gradient orbs */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md"
      >
        {/* Back Button */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.button
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('landing')}
            className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
            aria-label="Back to landing page"
          >
            <ArrowLeft className="size-4" />
            <span>Back</span>
          </motion.button>
        </motion.div>

        <GlassCard>
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            {/* Logo */}
            <motion.div variants={itemVariants} className="mb-8 text-center">
              <h1 className="gradient-text text-2xl font-bold tracking-tight">Nova AI</h1>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants} className="mb-8 text-center">
              <h2 className="text-xl font-semibold text-white">Welcome back</h2>
              <p className="mt-2 text-sm text-white/50">Sign in to continue to Nova AI</p>
            </motion.div>

            {/* Form */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                {/* Email */}
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/30" />
                            <Input
                              {...field}
                              type="email"
                              placeholder="alex@example.com"
                              className="h-11 rounded-xl border-white/[0.08] bg-white/[0.04] pl-10 text-white placeholder:text-white/25 focus-visible:border-primary/50 focus-visible:ring-primary/30 focus-visible:ring-[3px]"
                              aria-label="Email address"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                {/* Password */}
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/30" />
                            <Input
                              {...field}
                              type={showPassword ? 'text' : 'password'}
                              placeholder="Enter your password"
                              className="h-11 rounded-xl border-white/[0.08] bg-white/[0.04] pl-10 pr-10 text-white placeholder:text-white/25 focus-visible:border-primary/50 focus-visible:ring-primary/30 focus-visible:ring-[3px]"
                              aria-label="Password"
                            />
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 transition-colors hover:text-white/60"
                              aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                            </motion.button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                {/* Remember Me & Forgot Password */}
                <motion.div variants={itemVariants} className="flex items-center justify-between">
                  <FormField
                    control={form.control}
                    name="rememberMe"
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                          />
                        </FormControl>
                        <Label className="cursor-pointer text-sm text-white/50">Remember me</Label>
                      </FormItem>
                    )}
                  />
                  <motion.button
                    type="button"
                    whileHover={{ color: '#6C63FF' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('forgot-password')}
                    className="text-sm font-medium text-white/50 transition-colors hover:text-primary"
                  >
                    Forgot password?
                  </motion.button>
                </motion.div>

                {/* Submit Button */}
                <motion.div variants={itemVariants}>
                  <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="h-11 w-full rounded-xl bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90 disabled:opacity-70"
                    >
                      {isLoading ? (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-2"
                        >
                          <Loader2 className="size-4 animate-spin" />
                          Signing in...
                        </motion.span>
                      ) : (
                        'Sign In'
                      )}
                    </Button>
                  </motion.div>
                </motion.div>
              </form>
            </Form>

            <Divider />
            <SocialButtons />

            {/* Bottom link */}
            <motion.p variants={itemVariants} className="mt-8 text-center text-sm text-white/50">
              Don&apos;t have an account?{' '}
              <motion.button
                whileHover={{ color: '#6C63FF' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('register')}
                className="font-medium text-white/70 transition-colors hover:text-primary"
              >
                Sign up
              </motion.button>
            </motion.p>
          </motion.div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

// ──────────────────────────── REGISTER PAGE ────────────────────────────

export function RegisterPage() {
  const navigate = useAppStore((s) => s.navigate);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: undefined as unknown as true,
    },
  });

  const passwordValue = form.watch('password');

  const onSubmit = async (_data: RegisterFormData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    navigate('verify-email');
  };

  return (
    <div className="grid-pattern relative flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="pointer-events-none absolute left-1/3 top-1/3 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/3 right-1/3 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md"
      >
        {/* Back Button */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.button
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('landing')}
            className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
            aria-label="Back to landing page"
          >
            <ArrowLeft className="size-4" />
            <span>Back</span>
          </motion.button>
        </motion.div>

        <GlassCard>
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            {/* Logo */}
            <motion.div variants={itemVariants} className="mb-8 text-center">
              <h1 className="gradient-text text-2xl font-bold tracking-tight">Nova AI</h1>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants} className="mb-8 text-center">
              <h2 className="text-xl font-semibold text-white">Create your account</h2>
              <p className="mt-2 text-sm text-white/50">Get started with Nova AI for free</p>
            </motion.div>

            {/* Form */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                {/* Full Name */}
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">Full Name</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/30" />
                            <Input
                              {...field}
                              placeholder="John Doe"
                              className="h-11 rounded-xl border-white/[0.08] bg-white/[0.04] pl-10 text-white placeholder:text-white/25 focus-visible:border-primary/50 focus-visible:ring-primary/30 focus-visible:ring-[3px]"
                              aria-label="Full name"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                {/* Email */}
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/30" />
                            <Input
                              {...field}
                              type="email"
                              placeholder="alex@example.com"
                              className="h-11 rounded-xl border-white/[0.08] bg-white/[0.04] pl-10 text-white placeholder:text-white/25 focus-visible:border-primary/50 focus-visible:ring-primary/30 focus-visible:ring-[3px]"
                              aria-label="Email address"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                {/* Password */}
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/30" />
                            <Input
                              {...field}
                              type={showPassword ? 'text' : 'password'}
                              placeholder="Create a password"
                              className="h-11 rounded-xl border-white/[0.08] bg-white/[0.04] pl-10 pr-10 text-white placeholder:text-white/25 focus-visible:border-primary/50 focus-visible:ring-primary/30 focus-visible:ring-[3px]"
                              aria-label="Password"
                            />
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 transition-colors hover:text-white/60"
                              aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                            </motion.button>
                          </div>
                        </FormControl>
                        <PasswordStrengthIndicator password={passwordValue || ''} />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                {/* Confirm Password */}
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">Confirm Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/30" />
                            <Input
                              {...field}
                              type={showConfirmPassword ? 'text' : 'password'}
                              placeholder="Confirm your password"
                              className="h-11 rounded-xl border-white/[0.08] bg-white/[0.04] pl-10 pr-10 text-white placeholder:text-white/25 focus-visible:border-primary/50 focus-visible:ring-primary/30 focus-visible:ring-[3px]"
                              aria-label="Confirm password"
                            />
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 transition-colors hover:text-white/60"
                              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                            >
                              {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                            </motion.button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                {/* Terms Checkbox */}
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="agreeToTerms"
                    render={({ field }) => (
                      <FormItem className="flex items-start gap-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-0.5 border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                          />
                        </FormControl>
                        <Label className="cursor-pointer text-sm leading-snug text-white/50">
                          I agree to the{' '}
                          <span className="text-white/70 underline underline-offset-2 hover:text-primary">
                            Terms of Service
                          </span>{' '}
                          and{' '}
                          <span className="text-white/70 underline underline-offset-2 hover:text-primary">
                            Privacy Policy
                          </span>
                        </Label>
                      </FormItem>
                    )}
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.div variants={itemVariants}>
                  <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="h-11 w-full rounded-xl bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90 disabled:opacity-70"
                    >
                      {isLoading ? (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-2"
                        >
                          <Loader2 className="size-4 animate-spin" />
                          Creating account...
                        </motion.span>
                      ) : (
                        'Create Account'
                      )}
                    </Button>
                  </motion.div>
                </motion.div>
              </form>
            </Form>

            <Divider />
            <SocialButtons />

            {/* Bottom link */}
            <motion.p variants={itemVariants} className="mt-8 text-center text-sm text-white/50">
              Already have an account?{' '}
              <motion.button
                whileHover={{ color: '#6C63FF' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('login')}
                className="font-medium text-white/70 transition-colors hover:text-primary"
              >
                Sign in
              </motion.button>
            </motion.p>
          </motion.div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

// ──────────────────────────── FORGOT PASSWORD PAGE ────────────────────────────

export function ForgotPasswordPage() {
  const navigate = useAppStore((s) => s.navigate);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (_data: ForgotPasswordFormData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setIsSuccess(true);
  };

  return (
    <div className="grid-pattern relative flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/5 blur-[100px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md"
      >
        {/* Back Button */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.button
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('login')}
            className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
            aria-label="Back to sign in"
          >
            <ArrowLeft className="size-4" />
            <span>Back to sign in</span>
          </motion.button>
        </motion.div>

        <GlassCard>
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="form"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                >
                  {/* Lock Icon */}
                  <motion.div variants={itemVariants} className="mb-8 flex justify-center">
                    <motion.div
                      className="glow-primary flex size-16 items-center justify-center rounded-2xl bg-primary/10"
                      animate={{
                        boxShadow: [
                          '0 0 20px rgba(108, 99, 255, 0.3), 0 0 60px rgba(108, 99, 255, 0.1)',
                          '0 0 30px rgba(108, 99, 255, 0.4), 0 0 80px rgba(108, 99, 255, 0.15)',
                          '0 0 20px rgba(108, 99, 255, 0.3), 0 0 60px rgba(108, 99, 255, 0.1)',
                        ],
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Lock className="size-7 text-primary" />
                    </motion.div>
                  </motion.div>

                  {/* Heading */}
                  <motion.div variants={itemVariants} className="mb-8 text-center">
                    <h2 className="text-xl font-semibold text-white">Reset your password</h2>
                    <p className="mt-2 text-sm text-white/50">
                      Enter your email and we&apos;ll send you a reset link
                    </p>
                  </motion.div>

                  {/* Form */}
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      <motion.div variants={itemVariants}>
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/70">Email</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/30" />
                                  <Input
                                    {...field}
                                    type="email"
                                    placeholder="alex@example.com"
                                    className="h-11 rounded-xl border-white/[0.08] bg-white/[0.04] pl-10 text-white placeholder:text-white/25 focus-visible:border-primary/50 focus-visible:ring-primary/30 focus-visible:ring-[3px]"
                                    aria-label="Email address"
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </motion.div>

                      <motion.div variants={itemVariants}>
                        <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                          <Button
                            type="submit"
                            disabled={isLoading}
                            className="h-11 w-full rounded-xl bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90 disabled:opacity-70"
                          >
                            {isLoading ? (
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex items-center gap-2"
                              >
                                <Loader2 className="size-4 animate-spin" />
                                Sending...
                              </motion.span>
                            ) : (
                              'Send Reset Link'
                            )}
                          </Button>
                        </motion.div>
                      </motion.div>
                    </form>
                  </Form>

                  <motion.div variants={itemVariants} className="mt-6 text-center">
                    <motion.button
                      whileHover={{ color: '#6C63FF' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate('login')}
                      className="text-sm text-white/50 transition-colors hover:text-primary"
                    >
                      Back to sign in
                    </motion.button>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                  className="py-4"
                >
                  {/* Checkmark */}
                  <motion.div variants={itemVariants} className="mb-8 flex justify-center">
                    <motion.div
                      variants={scaleInVariants}
                      className="glow-primary flex size-20 items-center justify-center rounded-full bg-green-500/10"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <CheckCircle2 className="size-10 text-green-500" />
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  {/* Success Message */}
                  <motion.div variants={itemVariants} className="mb-8 text-center">
                    <h2 className="text-xl font-semibold text-white">Check your email</h2>
                    <p className="mt-2 text-sm text-white/50">
                      We&apos;ve sent a password reset link to your email address. Please check your inbox and follow the instructions.
                    </p>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                      <Button
                        type="button"
                        onClick={() => navigate('login')}
                        className="h-11 w-full rounded-xl bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90"
                      >
                        Back to Sign In
                      </Button>
                    </motion.div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="mt-4 text-center">
                    <motion.button
                      whileHover={{ color: '#6C63FF' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setIsSuccess(false);
                        form.reset();
                      }}
                      className="text-sm text-white/50 transition-colors hover:text-primary"
                    >
                      Didn&apos;t receive the email? Try again
                    </motion.button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

// ──────────────────────────── VERIFY EMAIL PAGE ────────────────────────────

export function VerifyEmailPage() {
  const navigate = useAppStore((s) => s.navigate);
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setIsResending(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsResending(false);
    setResendCooldown(60);

    const interval = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="grid-pattern relative flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md"
      >
        <GlassCard>
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="py-4">
            {/* Animated Envelope Icon */}
            <motion.div variants={itemVariants} className="mb-8 flex justify-center">
              <motion.div
                variants={floatVariants}
                animate="animate"
                className="glow-accent relative flex size-24 items-center justify-center rounded-3xl bg-accent/10"
              >
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(0, 229, 255, 0.2), 0 0 60px rgba(0, 229, 255, 0.05)',
                      '0 0 30px rgba(0, 229, 255, 0.3), 0 0 80px rgba(0, 229, 255, 0.1)',
                      '0 0 20px rgba(0, 229, 255, 0.2), 0 0 60px rgba(0, 229, 255, 0.05)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex size-24 items-center justify-center rounded-3xl"
                >
                  {/* Envelope SVG */}
                  <svg
                    className="size-12 text-accent"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7L13.03 12.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </motion.div>

                {/* Floating notification dot */}
                <motion.div
                  className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-background"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8, type: 'spring', stiffness: 300 }}
                >
                  1
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Animated Progress Spinner */}
            <motion.div variants={itemVariants} className="mb-8 flex justify-center">
              <div className="relative flex size-16 items-center justify-center">
                <svg className="size-16 -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="3"
                  />
                  <motion.circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="url(#progressGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={175.93}
                    initial={{ strokeDashoffset: 175.93 }}
                    animate={{ strokeDashoffset: [175.93, 0, 175.93] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6C63FF" />
                      <stop offset="100%" stopColor="#00E5FF" />
                    </linearGradient>
                  </defs>
                </svg>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute"
                >
                  <div className="size-1.5 rounded-full bg-primary" />
                </motion.div>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants} className="mb-3 text-center">
              <h2 className="text-xl font-semibold text-white">Check your email</h2>
            </motion.div>

            <motion.div variants={itemVariants} className="mb-8 text-center">
              <p className="text-sm leading-relaxed text-white/50">
                We&apos;ve sent a verification link to{' '}
                <span className="font-medium text-white/80">alex@example.com</span>.
                <br />
                Please click the link to verify your account.
              </p>
            </motion.div>

            {/* Actions */}
            <motion.div variants={itemVariants} className="space-y-3">
              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Button
                  type="button"
                  disabled={isResending || resendCooldown > 0}
                  onClick={handleResend}
                  variant="ghost"
                  className="h-11 w-full rounded-xl border border-white/[0.08] text-white/70 hover:bg-white/[0.04] hover:text-white disabled:opacity-50"
                >
                  {isResending ? (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="size-4 animate-spin" />
                      Sending...
                    </motion.span>
                  ) : resendCooldown > 0 ? (
                    `Resend email in ${resendCooldown}s`
                  ) : (
                    'Resend email'
                  )}
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Button
                  type="button"
                  onClick={() => navigate('login')}
                  className="h-11 w-full rounded-xl bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90"
                >
                  Back to Sign In
                </Button>
              </motion.div>
            </motion.div>

            {/* Hint */}
            <motion.p variants={itemVariants} className="mt-6 text-center text-xs text-white/30">
              If you don&apos;t see the email, check your spam folder.
            </motion.p>
          </motion.div>
        </GlassCard>
      </motion.div>
    </div>
  );
}