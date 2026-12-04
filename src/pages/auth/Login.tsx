import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { authApi } from '@/api/services';
import { useAuth } from '@/hooks';
import { setToken, setUser } from '@/store/slices/authSlice';
import { getErrorMessage } from '@/lib/format';
import AuthShell from './AuthShell';

export const authField = 'h-12 w-full rounded-lg border border-input bg-card px-4 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const { dispatch } = useAuth();
  const navigate = useNavigate();
  const [sp] = useSearchParams();

  const login = useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ user, token }) => {
      dispatch(setToken(token)); dispatch(setUser(user as never));
      toast.success(`Welcome back, ${user.firstName}!`);
      const next = sp.get('next');
      navigate(next && next.startsWith('/') ? next : user.role === 'admin' ? '/admin' : user.role === 'vendor' ? '/vendor' : '/', { replace: true });
    },
    onError: (e) => toast.error(getErrorMessage(e, 'Could not sign in')),
  });

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to track orders and checkout faster.">
      <form onSubmit={(e) => { e.preventDefault(); login.mutate({ email, password }); }} className="space-y-4">
        <label className="block text-sm font-medium">Email<input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${authField} mt-1.5`} placeholder="you@example.com" /></label>
        <label className="block text-sm font-medium">Password
          <span className="relative mt-1.5 block">
            <input type={show ? 'text' : 'password'} required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={authField} placeholder="••••••••" />
            <button type="button" onClick={() => setShow(!show)} aria-label="Toggle password" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
          </span>
        </label>
        <div className="text-right text-sm"><Link to="/forgot-password" className="font-medium text-primary hover:underline">Forgot password?</Link></div>
        <button disabled={login.isPending} className="h-12 w-full rounded-lg bg-primary font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60">{login.isPending ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <p className="mt-8 text-center text-sm text-muted-foreground">New here? <Link to="/register" className="font-semibold text-primary hover:underline">Create an account</Link></p>
    </AuthShell>
  );
}
