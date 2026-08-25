import AiAutomation from '../components/AiAutomation';
import CodeShowcase from '../components/CodeShowcase';
import Cta from '../components/Cta';

export default function AiAutomationPage() {
  return (
    <>
      <div data-bg-key="ai">
        <AiAutomation />
        <CodeShowcase />
      </div>

      <div data-bg-key="cta">
        <Cta />
      </div>
    </>
  );
}
