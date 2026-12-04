import { Link } from 'react-router-dom';
import { Container, EmptyState } from '@/components/common/Section';
import ProductGrid from '@/components/client/ProductGrid';
import { useWishlist } from '@/hooks/useWishlist';

export default function Wishlist() {
  const { items } = useWishlist();
  const products = items.map((w) => w.productId).filter(Boolean);
  return (
    <Container className="py-10">
      <h1 className="mb-8 text-4xl font-semibold">Your wishlist</h1>
      {products.length ? <ProductGrid products={products} /> : <EmptyState title="Nothing saved yet" text="Tap the heart on any product to save it for later." action={<Link to="/products" className="font-semibold text-primary underline">Browse products</Link>} />}
    </Container>
  );
}
