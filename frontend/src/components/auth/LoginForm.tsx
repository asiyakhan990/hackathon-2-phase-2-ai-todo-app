'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

interface LoginFormProps {
  onError?: (error: string) => void;
  onSuccess?: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onError, onSuccess }) => {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(formData.email, formData.password);
      if (onSuccess) onSuccess();
      router.push('/dashboard');
    } catch (err) {
      const errorMsg = 'Invalid credentials. Please try again.';
      if (onError) onError(errorMsg);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="your@email.com"
        required
      />

      <Input
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="••••••••"
        required
      />

      <div className="flex items-center justify-between mt-2">
        <label className="flex items-center">
          <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
          <span className="ml-2 text-sm text-slate-600">Remember me</span>
        </label>

        <Link href="#" className="text-sm text-indigo-600 hover:underline">
          Forgot password?
        </Link>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="md"
        isLoading={isLoading}
        className="w-full mt-6"
      >
        Sign In
      </Button>

      <div className="mt-6 text-center text-sm text-slate-600">
        Don't have an account?{' '}
        <Link href="/signup" className="text-indigo-600 hover:underline">
          Sign up
        </Link>
      </div>
    </form>
  );
};