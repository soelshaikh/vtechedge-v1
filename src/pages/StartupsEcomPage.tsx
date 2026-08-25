import StartupsEcom from '../components/StartupsEcom';
import Cta from '../components/Cta';

export default function StartupsEcomPage() {
  return (
    <>
      <div data-bg-key="startups">
        <StartupsEcom />
      </div>

      <div data-bg-key="cta">
        <Cta />
      </div>
    </>
  );
}
