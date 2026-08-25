import Products from '../components/Products';
import Cta from '../components/Cta';

export default function ProductsPage() {
  return (
    <>
      <div data-bg-key="products">
        <Products />
      </div>

      <div data-bg-key="cta">
        <Cta />
      </div>
    </>
  );
}
