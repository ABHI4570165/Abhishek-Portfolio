import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import useInView, { usePrefersReducedMotion } from '../hooks/useInView';

// NudiReach in one picture: an automation flow (left) answers a customer's chat
// (centre) and updates their lead in the CRM (right), all in sync.
// The academy and people are the fictional ones from NudiReach's demo workspace.

const NODES = [
  { kind: 'Trigger', text: 'WhatsApp message' },
  { kind: 'Ask a question', text: 'Name → {{name}}' },
  { kind: 'Ask a question', text: 'City → {{city}}' },
  { kind: 'Buttons', text: 'Course → {{course}}' },
  { kind: 'Update lead', text: 'Status → Qualified' },
  { kind: 'Hand over', text: 'Assign a person' },
];

const STAGES = ['New', 'Contacted', 'Qualified', 'Meeting', 'Won'];

// One step per beat. `node` lights up in the flow; `stage`, `set` and
// `activity` update the lead; steps without `text` happen out of the customer's sight.
const SCRIPT = [
  { node: 0, from: 'me', text: 'Hi! I saw your ad on WhatsApp Status 👋', stage: 0, activity: 'New lead from a Status ad' },
  { node: 1, from: 'biz', text: 'Hi! May I know your name?', stage: 1 },
  { node: 1, from: 'me', text: 'Ananya', set: { name: 'Ananya' } },
  { node: 2, from: 'biz', text: 'Thanks, Ananya. Which city are you in?' },
  { node: 2, from: 'me', text: 'Bengaluru', set: { city: 'Bengaluru' } },
  { node: 3, from: 'biz', text: 'Which course interests you?', buttons: ['Data Analytics', 'Full Stack'] },
  { node: 3, from: 'me', text: 'Data Analytics', set: { course: 'Data Analytics' } },
  { node: 4, stage: 2, activity: 'Flow set status → Qualified' },
  { node: 5, from: 'biz', text: 'Thank you! A member of our team will contact you shortly.', set: { owner: 'Priya Sharma' }, activity: 'Assigned to Priya · round robin' },
];

const ConversationFlow = () => {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.35 });
  const [step, setStep] = useState(-1);
  const [typing, setTyping] = useState(false);

  // Advance the script while on screen; show "typing…" before each business reply.
  useEffect(() => {
    if (!inView || reduced) return;
    const last = step >= SCRIPT.length - 1;
    const next = SCRIPT[step + 1];
    const delay = last ? 4500 : step < 0 ? 900 : 1700;
    const timers = [];
    if (next?.from === 'biz') timers.push(setTimeout(() => setTyping(true), Math.max(delay - 950, 0)));
    timers.push(setTimeout(() => {
      setTyping(false);
      setStep(last ? -1 : step + 1);
    }, delay));
    return () => timers.forEach(clearTimeout);
  }, [step, inView, reduced]);

  const at = reduced ? SCRIPT.length - 1 : step;
  const shown = SCRIPT.slice(0, at + 1);
  const messages = shown.map((s, i) => ({ ...s, i })).filter((s) => s.text);
  const chosen = new Set(messages.filter((m) => m.from === 'me').map((m) => m.text));
  const lead = Object.assign({}, ...shown.map((s) => s.set || {}));
  const stage = shown.reduce((acc, s) => s.stage ?? acc, -1);
  const activity = shown.filter((s) => s.activity).map((s) => s.activity).reverse();
  const node = at >= 0 ? SCRIPT[at].node : -1;

  return (
    <div
      className="cf"
      ref={ref}
      role="img"
      aria-label="Animated illustration of NudiReach: a no-code automation flow answers a customer on WhatsApp, collects their name, city and course, marks the lead Qualified and assigns it to a team member."
    >
      {/* Automation flow */}
      <div className="cf-col cf-flow">
        <p className="cf-label"><i /> Automation flow</p>
        <ol className="cf-nodes">
          {NODES.map((n, i) => (
            <li key={i} className={`cf-node ${i < node ? 'done' : ''} ${i === node ? 'active' : ''}`}>
              <span className="cf-kind">{n.kind}</span>
              <span className="cf-text">{n.text}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* The customer's phone */}
      <div className="cf-col cf-phone-col">
        <p className="cf-label"><i /> What the customer sees</p>
        <div className="cf-phone">
          <span className="cf-notch" />
          <div className="cf-chat-head">
            <span className="cf-biz-avatar">S</span>
            <div>
              <b>Sunrise Skill Academy</b>
              <small>Business account</small>
            </div>
          </div>
          <div className="cf-chat">
            <span className="cf-day">Today</span>
            {messages.map((m) => (
              <div key={m.i} className={`cf-msg ${m.from}`}>
                {m.text}
                {m.buttons && (
                  <span className="cf-btns">
                    {m.buttons.map((b) => (
                      <span key={b} className={chosen.has(b) ? 'chosen' : ''}>{b}</span>
                    ))}
                  </span>
                )}
                <small>
                  {m.i < 5 ? '12:37' : '12:38'}
                  {m.from === 'me' && <i className="cf-ticks">✓✓</i>}
                </small>
              </div>
            ))}
            {typing && <div className="cf-typing"><i /><i /><i /></div>}
          </div>
          <div className="cf-input"><span>Message</span><i /></div>
        </div>
      </div>

      {/* The lead in the CRM */}
      <div className="cf-col cf-lead">
        <p className="cf-label"><i /> What the team sees</p>
        <div className="cf-card">
          <div className="cf-who">
            <span className="cf-avatar">{lead.name ? lead.name[0] : '?'}</span>
            <div>
              <b key={lead.name || 'none'}>{lead.name || (stage < 0 ? 'Waiting for a message…' : 'New contact')}</b>
              {stage >= 0 && <small><FaWhatsapp /> WhatsApp · Status ad</small>}
            </div>
          </div>

          <dl className="cf-fields">
            <div><dt>City</dt><dd key={lead.city || '-'}>{lead.city || '—'}</dd></div>
            <div><dt>Course</dt><dd key={lead.course || '-'}>{lead.course || '—'}</dd></div>
            <div><dt>Owner</dt><dd key={lead.owner || '-'}>{lead.owner || 'Unassigned'}</dd></div>
          </dl>

          <p className="cf-sub">Pipeline</p>
          <ol className="cf-stages">
            {STAGES.map((s, i) => (
              <li key={s} className={i < stage ? 'done' : i === stage ? 'current' : ''}>{s}</li>
            ))}
          </ol>

          <p className="cf-sub">Activity</p>
          <ul className="cf-activity">
            {activity.length === 0 && <li className="empty">Nothing yet</li>}
            {activity.slice(0, 3).map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ConversationFlow;
