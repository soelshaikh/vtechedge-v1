import BusinessSolutions from '../components/BusinessSolutions';
import Cta from '../components/Cta';

export default function BusinessSolutionsPage() {
  return (
    <>
      <div data-bg-key="biz">
        <BusinessSolutions />
      </div>

      <div data-bg-key="cta">
        <Cta />
      </div>
    </>
  );
}
