import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Mail, Lock, Eye, EyeOff, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { authApi } from '@/services/api/authApi';
import { setUser, setToken } from '@/store/slices/authSlice';
import { addToast } from '@/store/slices/toastSlice';
import SEO from '@/components/common/SEO';

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await authApi.login(email, password);
      
      // Update Redux state (which also updates localStorage)
      dispatch(setUser(response.user));
      dispatch(setToken(response.token));
      
      dispatch(addToast({
        type: 'success',
        message: `Welcome back, ${response.user.firstName}!`,
      }));
      
      // Check if there's a redirect path from checkout
      const redirectPath = sessionStorage.getItem('redirectAfterLogin');
      
      if (redirectPath) {
        sessionStorage.removeItem('redirectAfterLogin');
        navigate(redirectPath);
      } else {
        // Navigate based on user role
        const roleRedirects: Record<string, string> = {
          customer: '/',
          vendor: '/vendor/dashboard',
          admin: '/admin/dashboard',
        };
        
        navigate(roleRedirects[response.user.role] || '/');
      }
    } catch (error: any) {
      dispatch(addToast({
        type: 'error',
        message: error.message || 'Login failed. Please try again.',
      }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO 
        title="Login"
        description="Sign in to your Kaziranga Flavours account"
      />
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 flex">
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            {/* Logo & Header */}
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center gap-2 mb-4">
                <ShoppingBag className="w-10 h-10 text-primary" />
                <span className="text-2xl font-bold">Kaziranga Flavours</span>
              </Link>
              <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
              <p className="text-muted-foreground">Sign in to continue shopping</p>
            </div>

            {/* Form Card */}
            <div className="bg-card border border-border rounded-xl p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-11 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-12 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-border" 
                    />
                    <span className="text-muted-foreground">Remember me</span>
                  </label>
                  <Link to="/forgot-password" className="text-primary hover:underline font-medium">
                    Forgot Password?
                  </Link>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  size="lg"
                  className="w-full"
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-card text-muted-foreground">or</span>
                </div>
              </div>

              {/* Sign Up Link */}
              <p className="text-center text-muted-foreground text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary hover:underline font-semibold">
                  Create Account
                </Link>
              </p>

              {/* Demo Credentials */}
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <p className="text-xs font-semibold mb-3 text-center">Demo Credentials</p>
                <div className="space-y-3 text-xs">
                  <div className="p-2 bg-background rounded border border-border">
                    <p className="font-semibold text-foreground mb-1">👤 Customer Account</p>
                    <p className="text-muted-foreground">📧 Email: <span className="font-mono">customer@kazirangaflavours.com</span></p>
                    <p className="text-muted-foreground">🔐 Password: <span className="font-mono">Customer@123</span></p>
                  </div>
                  <div className="p-2 bg-background rounded border border-border">
                    <p className="font-semibold text-foreground mb-1">🏪 Vendor Account</p>
                    <p className="text-muted-foreground">📧 Email: <span className="font-mono">vendor@kazirangaflavours.com</span></p>
                    <p className="text-muted-foreground">🔐 Password: <span className="font-mono">Vendor@123</span></p>
                  </div>
                  <div className="p-2 bg-background rounded border border-border">
                    <p className="font-semibold text-foreground mb-1">🛡️ Admin Account</p>
                    <p className="text-muted-foreground">📧 Email: <span className="font-mono">admin@kazirangaflavours.com</span></p>
                    <p className="text-muted-foreground">🔐 Password: <span className="font-mono">Admin@123456</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Hero Image */}
        <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary to-primary/80 items-center justify-center p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}></div>
          </div>
          <div className="relative z-10 text-white max-w-md text-center">
            <h2 className="text-4xl font-bold mb-4">Discover Authentic Flavours</h2>
            <p className="text-lg opacity-90 mb-8">
              Experience the rich heritage of Assamese cuisine and traditional products
            </p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm opacity-80">Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-sm opacity-80">Vendors</div>
              </div>
              <div>
                <div className="text-3xl font-bold">10k+</div>
                <div className="text-sm opacity-80">Customers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
