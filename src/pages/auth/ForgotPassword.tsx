import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { MailCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { authApi } from '@/api/services';
import { getErrorMessage } from '@/lib/format';
import AuthShell from './AuthShell';
import { authField } from './Login';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const send = useMutation({ mutationFn: () => authApi.forgotPassword(email), onError: (e) => toast.error(getErrorMessage(e, 'Could not send the email')) });
  return (
    <AuthShell title="Forgot password?" subtitle="Enter your email and we'll send you a link to choose a new one.">
      {send.isSuccess ? (
        <div className="rounded-2xl bg-success/10 p-6 text-center"><MailCheck className="mx-auto h-10 w-10 text-success" /><p className="mt-3 font-semibold">Check your inbox</p><p className="mt-1 text-sm text-muted-foreground">If an account exists for <b>{email}</b>, a reset link is on its way. It expires in 1 hour.</p></div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); send.mutate(); }} className="space-y-4">
          <input type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className={authField} />
          <button disabled={send.isPending} className="h-12 w-full rounded-lg bg-primary font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{send.isPending ? 'Sending…' : 'Send reset link'}</button>
        </form>)}
      <Link to="/login" className="mt-8 block text-center text-sm font-semibold text-primary hover:underline">← Back to sign in</Link>
    </AuthShell>
  );
}
