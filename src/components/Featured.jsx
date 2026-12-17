import CaseStudy from './CaseStudy';
import ProctorConsole from './ProctorConsole';
import ConversationFlow from './ConversationFlow';
import { arivu, nudireach } from '../data/flagships';
import '../featured.css';

const TICKER = [
  'WebRTC', 'Llama 3.2 · self-hosted', 'Meta Graph API', '455 tests passing', '340+ endpoints',
  'Socket.IO', 'BullMQ', 'MediaPipe BlazeFace', 'NestJS', 'PostgreSQL', 'Redis', 'MongoDB',
  'Judge0 sandbox', 'Docker', 'GitHub Actions CI/CD',
];

// The two production products, each told as a case study with its own live illustration.
const Featured = () => (
  <section id="work" className="work">
    <div className="container">
      <div className="section-head reveal">
        <span className="section-index">02</span>
        <h2 className="section-title">Production Work</h2>
      </div>
      <p className="work-lead reveal">
        Two products I designed, built and deployed end to end.{' '}
        <span className="gradient-text">Both are live, with real users.</span>
      </p>
    </div>

    {/* The band is wider than the screen and tilted; the wrapper clips it so the page never scrolls sideways */}
    <div className="work-marquee-wrap" aria-hidden="true">
      <div className="work-marquee">
        <div className="work-marquee-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>{t}<i>✦</i></span>
          ))}
        </div>
      </div>
    </div>

    <CaseStudy project={arivu} signature={<ProctorConsole />} />
    <CaseStudy project={nudireach} signature={<ConversationFlow />} />
  </section>
);

export default Featured;
