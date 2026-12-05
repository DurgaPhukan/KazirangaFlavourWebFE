import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { catalogApi } from '@/api/services';
import { PageTitle } from '@/components/common/Dash';
import ProductForm from './ProductForm';

export default function EditProduct() {
  const { id = '' } = useParams();
  const { data, isLoading, isError } = useQuery({ queryKey: ['product', id], queryFn: () => catalogApi.product(id) });
  return (
    <>
      <PageTitle title="Edit product" sub={data?.name} action={<Link to="/vendor/products" className="text-sm font-semibold text-primary hover:underline">← My products</Link>} />
      {isLoading ? <div className="h-96 animate-pulse rounded-2xl bg-muted" />
        : isError || !data ? <p className="text-muted-foreground">We couldn't load this product.</p>
        : <ProductForm key={data._id} product={data} />}
    </>
  );
}
