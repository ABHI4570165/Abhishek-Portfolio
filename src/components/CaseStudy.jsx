import { useEffect, useRef, useState } from 'react';
import useInView, { usePrefersReducedMotion } from '../hooks/useInView';
import { FaFilePdf } from 'react-icons/fa';
import Lightbox from './Lightbox';

// Counts from 0 to `value` once `start` turns true.
const CountUp = ({ value, prefix = '', suffix = '', start }) => {
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start || reduced) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / 1600, 1);
      setN(Math.round(value * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, reduced, value]);

  return <>{prefix}{reduced ? value : n}{suffix}</>;
};

// Ordered steps that light up one after another (Arivu's student journey).
const Journey = ({ steps }) => {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.5 });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (steps.length + 3)), 850);
    return () => clearInterval(id);
  }, [inView, reduced, steps.length]);

  const at = reduced ? steps.length : Math.min(step, steps.length);
  const fill = Math.min(at, steps.length - 1) / (steps.length - 1);

  return (
    <div className="journey reveal" ref={ref}>
      <p className="journey-label">
        <span>Student journey</span> Each step unlocks the next; the server enforces the order
      </p>
      <div className="journey-scroll">
        <ol className="journey-track" style={{ '--p': fill, '--n': steps.length }}>
          {steps.map((s, i) => (
            <li key={s} className={i < at ? 'done' : i === at ? 'current' : ''}>
              <span className="journey-dot">{i < at ? '✓' : i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

const pad = (i) => String(i + 1).padStart(2, '0');

const TabPanel = ({ tab }) => {
  switch (tab.type) {
    case 'features':
      return (
        <ol className="feat-list">
          {tab.items.map((f, i) => (
            <li key={f.title}>
              <span className="feat-num">{pad(i)}</span>
              <h5>{f.title}</h5>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
      );
    case 'specs':
      return (
        <div className="spec-grid">
          {tab.items.map((s) => (
            <div key={s.title} className="spec">
              <span className="spec-kicker">{s.kicker}</span>
              <h5>{s.title}</h5>
              <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </div>
      );
    case 'cards':
      return (
        <div className="spec-grid">
          {tab.items.map((c, i) => (
            <div key={c.title} className="spec">
              <span className="spec-kicker">{pad(i)}</span>
              <h5>{c.title}</h5>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      );
    case 'incidents':
      return (
        <div className="incident-grid">
          {tab.items.map((b, i) => (
            <article key={b.title} className="incident">
              <div className="incident-bar">
                <span>Incident #{pad(i)}</span>
                <b>● Resolved</b>
              </div>
              <h5>{b.title}</h5>
              <dl>
                <div><dt className="i-sym">Symptom</dt><dd>{b.symptom}</dd></div>
                <div><dt className="i-cause">Root cause</dt><dd>{b.cause}</dd></div>
                <div><dt className="i-fix">Fix</dt><dd>{b.fix}</dd></div>
                <div><dt className="i-res">Result</dt><dd>{b.result}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      );
    case 'stack':
      return (
        <div className="stack-groups">
          {tab.groups.map((g) => (
            <div key={g.label} className="stack-group">
              <h5>{g.label}</h5>
              <div className="stack-chips">{g.items.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
};

// One production project: intro + signature visual, numbers, tabbed details, screens.
const CaseStudy = ({ project, signature }) => {
  const [tab, setTab] = useState(project.tabs[0].id);
  const [shot, setShot] = useState(null);
  const [statsRef, statsIn] = useInView({ threshold: 0.4, once: true });
  const tabRefs = useRef([]);
  const active = project.tabs.find((t) => t.id === tab);
  const id = project.id;

  const onTabKey = (e, i) => {
    const n = project.tabs.length;
    const keys = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const j = keys[e.key];
    setTab(project.tabs[j].id);
    tabRefs.current[j]?.focus();
  };

  return (
    <article id={id} className={`case case-${project.layout}`} data-accent={id} aria-labelledby={`${id}-name`}>
      <span className="case-glyph" aria-hidden="true">{project.kannada}</span>

      <div className="container">
        <div className="case-top">
          <header className="case-intro reveal">
            <div className="case-intro-head">
              <p className="case-kicker">
                <span>Case {project.index}</span>
                <span className="live-pill"><i /> Live in production</span>
              </p>
              <div className="case-brand">
                <img src={project.icon} alt="" className="case-icon" width="56" height="56" />
                <h3 id={`${id}-name`} className="case-name">{project.name}</h3>
              </div>
              <p className="case-meaning">
                <span lang="kn">{project.kannada}</span> ({project.roman}) · {project.meaning}
              </p>
              <p className="case-tagline">{project.tagline}</p>
            </div>

            <div className="case-intro-body">
              <div className="case-story">
                <p><b>Problem</b>{project.problem}</p>
                <p><b>What I built</b>{project.built}</p>
              </div>
              <dl className="case-meta">
                {project.meta.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <div className="case-actions">
                <button type="button" className="btn btn-primary case-btn" onClick={() => setShot(0)}>View screens</button>
                {project.pdf && (
                  <a
                    href={project.pdf.href}
                    download={project.pdf.file}
                    className="btn btn-outline case-pdf"
                    aria-label={`Download the ${project.name} case study, PDF, ${project.pdf.pages} pages, ${project.pdf.size}`}
                  >
                    <FaFilePdf aria-hidden="true" />
                    Case study PDF
                    <span className="case-pdf-meta">{project.pdf.pages} pp · {project.pdf.size}</span>
                  </a>
                )}
                <a href="#contact" className="btn btn-outline">Ask me about it</a>
              </div>
            </div>
          </header>

          <div className="case-signature reveal">{signature}</div>
        </div>

        {project.journey && <Journey steps={project.journey} />}

        <div className="case-stats" ref={statsRef}>
          {project.stats.map((s) => (
            <div key={s.label} className="case-stat">
              <b aria-hidden="true"><CountUp {...s} start={statsIn} /></b>
              <span className="sr-only">{s.prefix}{s.value}{s.suffix}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="case-tabs">
          <div className="tablist" role="tablist" aria-label={`${project.name} details`}>
            {project.tabs.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`${id}-tab-${t.id}`}
                className="tab"
                aria-selected={t.id === tab}
                aria-controls={`${id}-panel`}
                tabIndex={t.id === tab ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="tabpanel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${tab}`} key={tab}>
            <TabPanel tab={active} />
          </div>
        </div>

        <div className="case-screens">
          <div className="screens-head">
            <h4>Screens</h4>
            <p>Demo workspace · fictional data · click to enlarge</p>
          </div>
          <div className="filmstrip">
            {project.screens.map((s, i) => (
              <button key={s.file} type="button" className="shot" onClick={() => setShot(i)}>
                <span className="shot-bar" aria-hidden="true"><i /><i /><i /></span>
                <img src={`/work/${id}/${s.file}-sm.webp`} alt="" loading="lazy" width="720" height="450" />
                <span className="shot-cap">{s.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {shot !== null && (
        <Lightbox
          title={project.name}
          base={`/work/${id}`}
          screens={project.screens}
          index={shot}
          onIndex={setShot}
          onClose={() => setShot(null)}
          accent={id}
        />
      )}
    </article>
  );
};

export default CaseStudy;
