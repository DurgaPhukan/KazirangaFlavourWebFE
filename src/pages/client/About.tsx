import { Link } from 'react-router-dom';
import { Heart, Leaf, Sprout } from 'lucide-react';
import { Container, SectionHeading } from '@/components/common/Section';

const values = [
  { icon: Sprout, title: 'Authentic & pure', text: 'We buy directly from growers and home producers in Assam — nothing blended, nothing artificial.' },
  { icon: Heart, title: 'People first', text: 'Fair prices for farmers, artisans and women-led kitchens who keep traditional recipes alive.' },
  { icon: Leaf, title: 'Gentle on the earth', text: 'Small batches, minimal packaging and sourcing that respects the land around Kaziranga.' },
];

export default function About() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand py-28 text-center text-white">
        <img src="https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?w=1800&auto=format&fit=crop&q=70" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
        <Container><p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gold">Our story</p><h1 className="mx-auto max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">A pantry shaped by the Brahmaputra valley.</h1></Container>
      </section>
      <Container className="max-w-3xl py-20 text-lg leading-relaxed text-muted-foreground">
        <p>Assam is more than the world's greatest tea country. It is a land of fiery chillies, perfumed rice, fermented bamboo shoots, mustard oil and sweets made for Bihu. Yet most of these flavours never leave the villages that make them.</p>
        <p className="mt-6">Kaziranga Flavours exists to change that. We work directly with tea estates, spice growers and home producers, and bring their produce to your kitchen — fresh, honest and fairly priced.</p>
      </Container>
      <section className="bg-muted/60 py-20"><Container>
        <SectionHeading center eyebrow="What we stand for" title="Our promise" />
        <div className="grid gap-6 md:grid-cols-3">{values.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-8"><span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" /></span><h3 className="mt-5 text-xl font-semibold">{title}</h3><p className="mt-2 text-muted-foreground">{text}</p></div>))}</div>
      </Container></section>
      <Container className="py-20 text-center"><h2 className="text-3xl font-semibold">Taste it for yourself</h2><Link to="/products" className="mt-6 inline-flex h-12 items-center rounded-lg bg-primary px-8 font-semibold text-primary-foreground">Shop the collection</Link></Container>
    </>
  );
}
