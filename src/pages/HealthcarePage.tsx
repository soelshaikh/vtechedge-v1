import Healthcare from '../components/Healthcare';
import Cta from '../components/Cta';

export default function HealthcarePage() {
  return (
    <>
      <div data-bg-key="healthcare">
        <Healthcare />
      </div>

      <div data-bg-key="cta">
        <Cta />
      </div>
    </>
  );
}
