import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MapPin, Trash2 } from 'lucide-react';
import { userApi } from '@/api/services';
import { useAuth } from '@/hooks';
import { setUser } from '@/store/slices/authSlice';
import { Container } from '@/components/common/Section';
import { getErrorMessage } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { ApiAddress } from '@/types/api';
import { authField } from '../auth/Login';

type Tab = 'details' | 'addresses' | 'security';
const blank = { name: '', phoneNumber: '', addressLine1: '', addressLine2: '', city: '', state: 'Assam', postalCode: '' };

function Details() {
  const { user, dispatch } = useAuth();
  const [f, setF] = useState({ firstName: user?.firstName || '', lastName: user?.lastName || '', phoneNumber: user?.phoneNumber || '' });
  const save = useMutation({
    mutationFn: () => userApi.updateProfile(f),
    onSuccess: (u) => { dispatch(setUser({ ...(user as object), ...u } as never)); toast.success('Profile updated'); },
    onError: (e) => toast.error(getErrorMessage(e)),
  });
  return (
    <form onSubmit={(e) => { e.preventDefault(); save.mutate(); }} className="space-y-4">
      <div className="grid grid-cols-2 gap-4"><input required value={f.firstName} onChange={(e) => setF({ ...f, firstName: e.target.value })} className={authField} placeholder="First name" /><input required value={f.lastName} onChange={(e) => setF({ ...f, lastName: e.target.value })} className={authField} placeholder="Last name" /></div>
      <input disabled value={user?.email} className={`${authField} opacity-60`} />
      <input value={f.phoneNumber} onChange={(e) => setF({ ...f, phoneNumber: e.target.value })} className={authField} placeholder="Phone" maxLength={10} />
      <button disabled={save.isPending} className="h-12 rounded-lg bg-primary px-8 font-semibold text-primary-foreground disabled:opacity-60">{save.isPending ? 'Saving…' : 'Save changes'}</button>
    </form>
  );
}

function Addresses() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['addresses'], queryFn: userApi.addresses });
  const [f, setF] = useState(blank);
  const [open, setOpen] = useState(false);
  const refresh = () => qc.invalidateQueries({ queryKey: ['addresses'] });
  const add = useMutation({
    mutationFn: () => userApi.addAddress({ ...f, country: 'India', type: 'home', isDefault: !data?.length } as ApiAddress),
    onSuccess: () => { toast.success('Address saved'); setF(blank); setOpen(false); refresh(); },
    onError: (e) => toast.error(getErrorMessage(e, 'Check the address details')),
  });
  const del = useMutation({ mutationFn: userApi.deleteAddress, onSuccess: () => { toast.success('Address removed'); refresh(); }, onError: (e) => toast.error(getErrorMessage(e)) });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {isLoading ? <div className="h-24 animate-pulse rounded-xl bg-muted" /> : data?.map((a) => (
          <div key={a.id} className="flex gap-3 rounded-xl border border-border p-4 text-sm">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div className="flex-1"><p className="font-semibold">{a.name}{a.isDefault && <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase">Default</span>}</p><p className="text-muted-foreground">{a.addressLine1}{a.addressLine2 ? `, ${a.addressLine2}` : ''}, {a.city}, {a.state} {a.postalCode}<br />{a.phoneNumber}</p></div>
            <button onClick={() => del.mutate(a.id!)} aria-label="Delete address" className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
          </div>))}
        {!isLoading && !data?.length && <p className="text-sm text-muted-foreground">No saved addresses yet.</p>}
      </div>
      {open ? (
        <form onSubmit={(e) => { e.preventDefault(); add.mutate(); }} className="mt-6 grid gap-3 rounded-xl bg-muted/60 p-4 sm:grid-cols-2">
          <input required placeholder="Full name" className={authField} value={f.name} onChange={set('name')} />
          <input required placeholder="Phone (10 digits)" maxLength={10} className={authField} value={f.phoneNumber} onChange={set('phoneNumber')} />
          <input required placeholder="Address line 1" className={cn(authField, 'sm:col-span-2')} value={f.addressLine1} onChange={set('addressLine1')} />
          <input placeholder="Address line 2 (optional)" className={cn(authField, 'sm:col-span-2')} value={f.addressLine2} onChange={set('addressLine2')} />
          <input required placeholder="City" className={authField} value={f.city} onChange={set('city')} />
          <input required placeholder="PIN code" maxLength={6} className={authField} value={f.postalCode} onChange={set('postalCode')} />
          <input required placeholder="State" className={cn(authField, 'sm:col-span-2')} value={f.state} onChange={set('state')} />
          <div className="flex gap-2 sm:col-span-2"><button disabled={add.isPending} className="h-11 rounded-lg bg-primary px-6 font-semibold text-primary-foreground disabled:opacity-60">Save address</button><button type="button" onClick={() => setOpen(false)} className="h-11 px-4 text-sm">Cancel</button></div>
        </form>) : <button onClick={() => setOpen(true)} className="mt-6 h-11 rounded-lg border border-border px-5 text-sm font-semibold hover:bg-muted">+ Add new address</button>}
    </div>
  );
}

function Security() {
  const [f, setF] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const save = useMutation({
    mutationFn: () => userApi.changePassword({ currentPassword: f.currentPassword, newPassword: f.newPassword }),
    onSuccess: () => { toast.success('Password changed'); setF({ currentPassword: '', newPassword: '', confirm: '' }); },
    onError: (e) => toast.error(getErrorMessage(e, 'Could not change password')),
  });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (f.newPassword.length < 8) return toast.error('New password must be at least 8 characters');
    if (f.newPassword !== f.confirm) return toast.error("Passwords don't match");
    save.mutate();
  };
  return (
    <form onSubmit={submit} className="max-w-md space-y-4">
      <input type="password" required autoComplete="current-password" placeholder="Current password" className={authField} value={f.currentPassword} onChange={(e) => setF({ ...f, currentPassword: e.target.value })} />
      <input type="password" required autoComplete="new-password" placeholder="New password (min 8 characters)" className={authField} value={f.newPassword} onChange={(e) => setF({ ...f, newPassword: e.target.value })} />
      <input type="password" required autoComplete="new-password" placeholder="Confirm new password" className={authField} value={f.confirm} onChange={(e) => setF({ ...f, confirm: e.target.value })} />
      <button disabled={save.isPending} className="h-12 rounded-lg bg-primary px-8 font-semibold text-primary-foreground disabled:opacity-60">Update password</button>
    </form>
  );
}

export default function Profile() {
  const [tab, setTab] = useState<Tab>('details');
  const tabs: [Tab, string][] = [['details', 'Personal details'], ['addresses', 'Addresses'], ['security', 'Password']];
  return (
    <Container className="max-w-3xl py-10">
      <h1 className="mb-6 text-4xl font-semibold">My account</h1>
      <div className="mb-6 flex gap-1 border-b border-border">{tabs.map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={cn('-mb-px border-b-2 px-4 py-2.5 text-sm font-semibold transition', tab === k ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground')}>{l}</button>)}</div>
      <div className="rounded-2xl border border-border bg-card p-6">{tab === 'details' ? <Details /> : tab === 'addresses' ? <Addresses /> : <Security />}</div>
    </Container>
  );
}
