import WhoWeAre from '../components/WhoWeAre';
import Timeline from '../components/Timeline';
import Cta from '../components/Cta';

export default function WhoWeArePage() {
  return (
    <>
      <div data-bg-key="whoWeAre" className="section-light">
        <WhoWeAre />
      </div>

      <div data-bg-key="timeline">
        <Timeline />
      </div>

      <div data-bg-key="cta">
        <Cta />
      </div>
    </>
  );
}
