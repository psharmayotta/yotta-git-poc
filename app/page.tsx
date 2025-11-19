import FlashSale from '../components/FlashSale';
import TrendingProducts from '../components/TrendingProducts';
import BrandLogos from '../components/BrandLogos';
import CustomerReviews from '../components/CustomerReviews';

export default function Home() {
  return (
    <main>
      <FlashSale />
      <TrendingProducts />
      <BrandLogos />
      <CustomerReviews />
    </main>
  );
}
