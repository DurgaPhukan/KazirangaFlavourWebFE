import { useState } from 'react';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { Container } from '@/components/common/Section';
import { authField } from '../auth/Login';

const EMAIL = 'hello@kazirangaflavours.com';

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Message from ${f.name}`)}&body=${encodeURIComponent(`${f.message}\n\n${f.name} <${f.email}>`)}`;
  };
  const info = [[Mail, 'Email', EMAIL], [Phone, 'Phone', '+91 98765 43210'], [MapPin, 'Address', 'Guwahati, Assam, India'], [Clock, 'Hours', 'Mon–Sat, 9am – 6pm IST']] as const;
  return (
    <Container className="py-16">
      <div className="mb-12 max-w-2xl"><p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-accent">Contact</p><h1 className="text-5xl font-semibold">We'd love to hear from you.</h1><p className="mt-3 text-muted-foreground">Questions about an order, wholesale or a flavour you can't find? Write to us.</p></div>
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2"><input required placeholder="Your name" className={authField} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /><input required type="email" placeholder="Email" className={authField} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
          <textarea required rows={6} placeholder="How can we help?" className={`${authField} h-auto py-3`} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          <button className="h-12 rounded-lg bg-primary px-8 font-semibold text-primary-foreground hover:bg-primary/90">Send message</button>
        </form>
        <ul className="space-y-5">{info.map(([Icon, t, v]) => <li key={t} className="flex items-start gap-4 rounded-2xl bg-muted/70 p-5"><Icon className="mt-0.5 h-5 w-5 text-primary" /><div><p className="text-sm font-semibold">{t}</p><p className="text-muted-foreground">{v}</p></div></li>)}</ul>
      </div>
    </Container>
  );
}
