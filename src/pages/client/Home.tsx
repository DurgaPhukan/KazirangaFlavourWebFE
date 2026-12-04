import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Leaf, ShieldCheck, Truck, Sprout } from 'lucide-react';
import { catalogApi } from '@/api/services';
import ProductGrid from '@/components/client/ProductGrid';
import { Container, SectionHeading } from '@/components/common/Section';
import { FALLBACK_IMAGE } from '@/lib/format';

const IMG = {
  hero: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=1800&auto=format&fit=crop&q=75',
  story: 'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?w=1000&auto=format&fit=crop&q=75',
  tea: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&auto=format&fit=crop&q=75',
  spice: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=800&auto=format&fit=crop&q=75',
};

const values = [
  { icon: Sprout, title: 'Sourced at origin', text: 'Bought directly from Assam growers, estates and home kitchens.' },
  { icon: Leaf, title: 'Fresh & small-batch', text: 'Packed to order so aroma and flavour reach you intact.' },
  { icon: Truck, title: 'Delivered across India', text: 'Free shipping over ₹499, tracked from Assam to your door.' },
  { icon: ShieldCheck, title: 'Honest & secure', text: 'Transparent pricing, secure checkout, easy support.' },
];

export default function Home() {
  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: catalogApi.categories });
  const { data: best, isLoading } = useQuery({ queryKey: ['products', 'best'], queryFn: () => catalogApi.products({ sort: 'rating_desc', limit: 8 }) });
  const { data: fresh, isLoading: l2 } = useQuery({ queryKey: ['products', 'new'], queryFn: () => catalogApi.products({ sort: 'createdAt_desc', limit: 4 }) });

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand text-white">
        <img src={IMG.hero} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand via-brand/80 to-transparent" />
        <Container className="py-24 sm:py-32 lg:py-40">
          <div className="animate-fade-up max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur">
              <Leaf className="h-3.5 w-3.5" /> Direct from Assam
            </p>
            <h1 className="text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
              The taste of <span className="italic text-gold">Assam</span>, brought home.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Bold orthodox teas, fiery bhut jolokia, fragrant joha rice and heirloom pickles — gathered from the gardens and kitchens of the Brahmaputra valley.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex h-12 items-center gap-2 rounded-lg bg-gold px-7 font-semibold text-brand transition hover:brightness-110">Shop the collection <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/about" className="inline-flex h-12 items-center rounded-lg border border-white/30 px-7 font-semibold transition hover:bg-white/10">Our story</Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="border-b border-border bg-card">
        <Container className="grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
              <div><p className="text-sm font-semibold">{title}</p><p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">{text}</p></div>
            </div>
          ))}
        </Container>
      </section>

      {/* Categories */}
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Explore" title="Shop by category" subtitle="From first-flush teas to festival sweets." to="/products" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {(categories ?? []).slice(0, 6).map((c) => (
              <Link key={c._id} to={`/products?category=${c._id}&cname=${encodeURIComponent(c.name)}`} className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
                <img src={c.image || FALLBACK_IMAGE} alt="" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_IMAGE; }} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/20 to-transparent" />
                <span className="absolute inset-x-3 bottom-3 font-display text-lg font-semibold leading-tight text-white">{c.name}</span>
              </Link>
            ))}
            {!categories && Array.from({ length: 6 }, (_, i) => <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-muted" />)}
          </div>
        </Container>
      </section>

      {/* Bestsellers */}
      <section className="bg-muted/60 py-20">
        <Container>
          <SectionHeading eyebrow="Customer favourites" title="Top-rated this season" to="/products?sort=rating_desc" />
          <ProductGrid products={best?.data} loading={isLoading} count={8} />
        </Container>
      </section>

      {/* Story */}
      <section className="py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img src={IMG.story} alt="Assorted Assamese spices" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl" />
            <img src={IMG.tea} alt="" loading="lazy" className="absolute -bottom-8 -right-4 hidden w-40 rounded-2xl border-4 border-background object-cover shadow-xl sm:block lg:-right-8 lg:w-52" />
          </div>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">Our story</p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">Rooted in the land of the one-horned rhino.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Kaziranga Flavours began with a simple wish — to share the flavours we grew up with. Every product comes from a producer we know: tea pickers in Upper Assam, spice growers along the Brahmaputra, families who still ferment, dry and grind the traditional way.</p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">No middlemen, no shortcuts — just honest food with a story in every jar.</p>
            <Link to="/about" className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-7 font-semibold text-primary-foreground transition hover:bg-primary/90">Read our story <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Container>
      </section>

      {/* New arrivals */}
      <section className="pb-10">
        <Container>
          <SectionHeading eyebrow="Just landed" title="New arrivals" to="/products?sort=createdAt_desc" />
          <ProductGrid products={fresh?.data} loading={l2} />
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-brand px-8 py-14 text-center text-white sm:px-16">
            <div className="bg-leaf-pattern absolute inset-0" />
            <img src={IMG.spice} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-semibold sm:text-4xl">Make your kitchen smell like Assam.</h2>
              <p className="mt-3 text-white/80">Free delivery on orders above ₹499. Cash on delivery available.</p>
              <Link to="/products" className="mt-7 inline-flex h-12 items-center gap-2 rounded-lg bg-gold px-8 font-semibold text-brand hover:brightness-110">Start shopping <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
