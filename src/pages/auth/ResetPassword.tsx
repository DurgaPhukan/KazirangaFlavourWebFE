import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authApi } from '@/api/services';
import { getErrorMessage } from '@/lib/format';
import AuthShell from './AuthShell';
import { authField } from './Login';

export default function ResetPassword() {
  const [sp] = useSearchParams();
  const token = sp.get('token') || '';
  const navigate = useNavigate();
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const reset = useMutation({
    mutationFn: () => authApi.resetPassword({ token, password: pw }),
    onSuccess: () => { toast.success('Password updated — please sign in'); navigate('/login', { replace: true }); },
    onError: (e) => toast.error(getErrorMessage(e, 'Reset failed')),
  });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.length < 8) return toast.error('Password must be at least 8 characters');
    if (pw !== confirm) return toast.error("Passwords don't match");
    reset.mutate();
  };
  return (
    <AuthShell title="Choose a new password" subtitle="Pick something strong you haven't used elsewhere.">
      {!token ? <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">This reset link is incomplete. <Link to="/forgot-password" className="font-semibold underline">Request a new one</Link>.</p> : (
        <form onSubmit={submit} className="space-y-4">
          <input type="password" required autoComplete="new-password" placeholder="New password (min 8 characters)" value={pw} onChange={(e) => setPw(e.target.value)} className={authField} />
          <input type="password" required autoComplete="new-password" placeholder="Confirm new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={authField} />
          <button disabled={reset.isPending} className="h-12 w-full rounded-lg bg-primary font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{reset.isPending ? 'Saving…' : 'Update password'}</button>
        </form>)}
    </AuthShell>
  );
}
