import { PageTitle } from '@/components/common/Dash';
import ProductForm from './ProductForm';

export default function AddProduct() {
  return (
    <>
      <PageTitle title="Add a product" sub="Upload up to 8 photos — customers can browse them all on the product page." />
      <ProductForm />
    </>
  );
}
