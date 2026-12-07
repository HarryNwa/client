'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// 1. Fully typed Zod schema (including fullName)
const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(10, 'Must be at least 10 characters')
    .regex(/[0-9]/, 'Must contain a number')
    .regex(/[^a-zA-Z0-9]/, 'Must contain a symbol'),
  terms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms",
  }),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { terms: false }
  });

  // const onSubmit = async (data: RegisterFormValues) => {
  //   setIsLoading(true);
  //   setApiError(null);

  //   try {
  //     const response = await fetch('http://localhost:8080/api/v1/auth/register/buyer', {
  //       // const response = await fetch('http://localhost:8080/auth/check-email', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({
  //         email: data.email,
  //         password: data.password,
  //         fullName: data.fullName, // Now correctly uses the form value
  //         phone: data.phone
  //       })
  //     });

  //     const result = await response.json();

  //     if (!response.ok) {
  //       throw new Error(result.message || 'Registration failed');
  //     }

  //     // Save email to session storage so the next page can use it
  //     sessionStorage.setItem('pending_email', data.email);
      
  //     // Move to email verification page
  //     router.push('/check-email');
  //   } catch (err: any) {
  //     setApiError(err.message || 'Something went wrong. Please try again.');
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

    const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    setApiError(null);

    try {
      // Check if mock mode is enabled
      if (process.env.NEXT_PUBLIC_USE_MOCK_API === 'true') {
        console.log('[MOCK API] Simulating registration...');
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate delay
      } else {
        const response = await fetch('http://localhost:8080/api/v1/auth/register/buyer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: data.email,
            password: data.password,
            fullName: data.fullName,
            phone: data.phone
          })
        });

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || 'Registration failed');
        }
      }

      // Save email to session storage so the next page can use it
      sessionStorage.setItem('pending_email', data.email);
      
      // Move to email verification page
      router.push('/check-email');
    } catch (err: any) {
      setApiError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Progress Bar */}
      <div className="flex items-center space-x-2 mb-12 text-xs font-medium">
        <div className="flex items-center gap-2 text-[#0B3B2E]">
          <span className="flex items-center justify-center w-5 h-5 rounded bg-[#D9B45B] text-white">1</span>
          <span>Your details</span>
        </div>
        <span className="h-px bg-gray-300 w-8" />
        <div className="flex items-center gap-2 text-gray-400">
          <span className="flex items-center justify-center w-5 h-5 rounded border border-gray-300">2</span>
          <span>Verify email</span>
        </div>
        <span className="h-px bg-gray-300 w-8" />
        <div className="flex items-center gap-2 text-gray-400">
          <span className="flex items-center justify-center w-5 h-5 rounded border border-gray-300">3</span>
          <span>How you'll use it</span>
        </div>
      </div>

      <h2 className="text-[32px] font-serif text-[#0B3B2E] mb-2">Create your account</h2>
      <p className="text-sm text-gray-500 mb-8">
        Already have one? <Link href="/login" className="underline text-black">Sign in</Link>
      </p>

      {apiError && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
          {apiError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
          <input
            {...register('fullName')}
            type="text"
            placeholder="John Doe"
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[#0B3B2E] focus:ring-1 focus:ring-[#0B3B2E]"
          />
          {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone number</label>
          <div className="flex gap-2">
            <div className="flex items-center px-3 border border-gray-300 rounded-md bg-gray-50 text-sm font-medium">
              NG +234
            </div>
            <input
              {...register('phone')}
              type="tel"
              placeholder="708 070 2920"
              className="flex-1 border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[#0B3B2E] focus:ring-1 focus:ring-[#0B3B2E]"
            />
          </div>
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
          <input
            {...register('email')}
            type="email"
            placeholder="john.adeniyi@mail.com"
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[#0B3B2E] focus:ring-1 focus:ring-[#0B3B2E]"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
          <input
            {...register('password')}
            type="password"
            placeholder="password123"
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[#0B3B2E] focus:ring-1 focus:ring-[#0B3B2E]"
          />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-gray-500">At least 10 characters, with a number and a symbol.</p>
          </div>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

        {/* Terms Checkbox */}
        <div className="flex items-start gap-3 pt-2">
          <input
            {...register('terms')}
            type="checkbox"
            className="mt-1 w-4 h-4 rounded border-gray-300 text-[#0B3B2E] focus:ring-[#0B3B2E]"
          />
          <label className="text-xs text-gray-500 leading-relaxed">
            I agree to the <a href="#" className="underline text-gray-700">Terms of use</a> and <a href="#" className="underline text-gray-700">Privacy notice</a>, and consent to identity checks when I verify.
          </label>
        </div>
        {errors.terms && <p className="text-red-500 text-xs mt-1">{errors.terms.message}</p>}

        <Button 
          type="submit" 
          disabled={isLoading}
          className="w-full bg-[#0B3B2E] hover:bg-[#155e4b] disabled:opacity-50 text-white py-3 rounded-md text-sm font-medium mt-4"
        >
          {isLoading ? 'Creating account...' : 'Continue'}
        </Button>
      </form>
      
      <p className="mt-6 text-xs text-gray-500 leading-relaxed">
        Account type and role are chosen after you verify your email. A business account needs your company's CAC number later.
      </p>
    </>
  );
}