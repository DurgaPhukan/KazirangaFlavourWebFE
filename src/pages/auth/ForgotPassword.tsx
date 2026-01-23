import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { Input, Button } from '@/components/common';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-8 shadow-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">
              Forgot Password?
            </h1>
            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mt-2">
              We'll help you reset it
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm">
                Enter your email address and we'll send you a link to reset your password.
              </p>

              <Input
                label="Email Address"
                type="email"
                icon={<Mail size={18} />}
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? 'Sending...' : 'Send Reset Link'}
              </Button>

              <Link
                to="/login"
                className="flex items-center justify-center gap-2 text-primary hover:text-primary-dark font-medium text-sm"
              >
                <ArrowLeft size={16} />
                Back to Login
              </Link>
            </form>
          ) : (
            <div className="space-y-6 text-center">
              <div className="text-5xl mb-4">✓</div>
              <div>
                <h2 className="text-lg font-semibold text-light-text dark:text-dark-text mb-2">
                  Check Your Email
                </h2>
                <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm">
                  We've sent a password reset link to {email}. Check your email and follow the link to reset your password.
                </p>
              </div>

              <div className="bg-info bg-opacity-10 border border-info border-opacity-30 rounded-lg p-4 text-xs text-info">
                💡 The link will expire in 24 hours. If you don't receive the email, check your spam folder.
              </div>

              <Button
                onClick={() => navigate('/login')}
                className="w-full"
              >
                Return to Login
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
