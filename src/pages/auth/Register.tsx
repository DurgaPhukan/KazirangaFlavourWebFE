import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authApi } from '@/api/services';
import { useAuth } from '@/hooks';
import { setToken, setUser } from '@/store/slices/authSlice';
import { getErrorMessage } from '@/lib/format';
import AuthShell from './AuthShell';
import { authField } from './Login';

export default function Register() {
  const [sp] = useSearchParams();
  const isVendor = sp.get('role') === 'vendor';
  const [f, setF] = useState({ firstName: '', lastName: '', email: '', phoneNumber: '', password: '' });
  const { dispatch } = useAuth();
  const navigate = useNavigate();
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const reg = useMutation({
    mutationFn: () => authApi.register({ ...f, ...(isVendor ? { role: 'vendor' } : {}) } as never),
    onSuccess: ({ user, token }) => {
      if (isVendor) { toast.success('Application received! An admin will review your seller account.'); navigate('/login'); return; }
      dispatch(setToken(token)); dispatch(setUser(user as never)); toast.success('Account created — welcome!'); navigate('/', { replace: true });
    },
    onError: (e) => toast.error(getErrorMessage(e, 'Could not create account')),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(f.phoneNumber)) return toast.error('Phone number must be 10 digits');
    if (f.password.length < 8) return toast.error('Password must be at least 8 characters');
    reg.mutate();
  };

  return (
    <AuthShell title={isVendor ? 'Sell on Kaziranga' : 'Create your account'} subtitle={isVendor ? 'Register as a seller — we verify every shop before going live.' : 'Save favourites, track orders and checkout in seconds.'}>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input required placeholder="First name" autoComplete="given-name" value={f.firstName} onChange={set('firstName')} className={authField} />
          <input required placeholder="Last name" autoComplete="family-name" value={f.lastName} onChange={set('lastName')} className={authField} />
        </div>
        <input type="email" required placeholder="Email" autoComplete="email" value={f.email} onChange={set('email')} className={authField} />
        <input required placeholder="Phone (10 digits)" inputMode="numeric" maxLength={10} value={f.phoneNumber} onChange={set('phoneNumber')} className={authField} />
        <input type="password" required placeholder="Password (min 8 characters)" autoComplete="new-password" value={f.password} onChange={set('password')} className={authField} />
        <button disabled={reg.isPending} className="h-12 w-full rounded-lg bg-primary font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60">{reg.isPending ? 'Creating…' : 'Create account'}</button>
      </form>
      <p className="mt-8 text-center text-sm text-muted-foreground">Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link></p>
    </AuthShell>
  );
}
