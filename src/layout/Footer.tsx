import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '@/components/common/Logo';

const cols = [
  { title: 'Shop', links: [['Tea', '/products?search=tea'], ['Spices', '/products?search=spice'], ['Rice & Grains', '/products?search=rice'], ['Pickles', '/products?search=pickle'], ['All products', '/products']] },
  { title: 'Company', links: [['Our story', '/about'], ['Contact us', '/contact'], ['Sell with us', '/register?role=vendor']] },
  { title: 'Account', links: [['Sign in', '/login'], ['My orders', '/orders'], ['Wishlist', '/wishlist'], ['Cart', '/cart']] },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-brand text-white/80">
      <div className="bg-leaf-pattern absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-5 lg:px-8">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">Small-batch teas, hand-ground spices and pantry heirlooms from the gardens, villages and kitchens of Assam — shipped fresh across India.</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> Guwahati, Assam, India</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> hello@kazirangaflavours.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> +91 98765 43210</li>
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="font-display text-base font-semibold text-white">{c.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map(([l, to]) => <li key={l}><Link to={to} className="transition hover:text-gold">{l}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-white/60">© {new Date().getFullYear()} Kaziranga Flavours. Made with care in Assam.</div>
    </footer>
  );
}
