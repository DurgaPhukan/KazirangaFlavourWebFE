import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function SectionHeading({ eyebrow, title, subtitle, to, cta = 'View all', center }: { eyebrow?: string; title: string; subtitle?: string; to?: string; cta?: string; center?: boolean }) {
  return (
    <div className={`mb-10 flex flex-wrap items-end justify-between gap-4 ${center ? 'flex-col items-center text-center' : ''}`}>
      <div>
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>}
        <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-xl text-muted-foreground">{subtitle}</p>}
      </div>
      {to && <Link to={to} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary">{cta}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>}
    </div>
  );
}

export const Container = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

export const EmptyState = ({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) => (
  <div className="mx-auto max-w-md py-20 text-center">
    <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-muted text-3xl">🍃</div>
    <h2 className="text-2xl font-semibold">{title}</h2>
    {text && <p className="mt-2 text-muted-foreground">{text}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);
