import Logo from '@/components/common/Logo';

export default function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-brand lg:block">
        <img src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=1400&auto=format&fit=crop&q=75" alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/40 to-brand/60" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Logo light />
          <div><p className="font-display text-4xl font-semibold leading-tight">“Every cup, every spoonful — a little piece of Assam.”</p><p className="mt-4 text-white/70">Join thousands of food lovers discovering authentic flavours.</p></div>
        </div>
      </div>
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-4xl font-semibold">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
