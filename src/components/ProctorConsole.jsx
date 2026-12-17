import { useEffect, useState } from 'react';
import useInView, { usePrefersReducedMotion } from '../hooks/useInView';

// Arivu's live-proctoring grid, re-created as an animated illustration.
// Names are the fictional ones from Arivu's demo workspace.
const STUDENTS = [
  { name: 'Abhinav Pai', skin: '#e0ac7e', shirt: '#3b82f6', hair: '#1c1512' },
  { name: 'Deepak Shenoy', skin: '#c68a5e', shirt: '#22c55e', hair: '#0f0d0c' },
  { name: 'Mohit Nair', skin: '#d9a273', shirt: '#8b5cf6', hair: '#2a1d16' },
  { name: 'Ritesh Joshi', skin: '#a86f4a', shirt: '#ef4444', hair: '#0f0d0c' },
];

// Each beat sets every tile's state and adds one line to the event log.
const BEATS = [
  { states: ['ok', 'ok', 'ok', 'ok'], log: 'All 4 students · exactly 1 face ✓' },
  { states: ['ok', 'warn', 'ok', 'ok'], log: 'Deepak Shenoy · tab switch → warning 1/3' },
  { states: ['ok', 'warn', 'alert', 'ok'], log: 'Mohit Nair · 2 faces in 2 checks → violation' },
  { states: ['ok', 'ok', 'alert', 'ok'], log: 'Admin → Mohit Nair · warning sent with photo proof' },
  { states: ['ok', 'ok', 'ok', 'reconnect'], log: 'Ritesh Joshi · page refreshed → 60 s grace' },
  { states: ['ok', 'ok', 'ok', 'ok'], log: 'Ritesh Joshi · video re-attached automatically' },
];

const BADGE = { ok: 'Connected', warn: 'Tab switch', alert: '2 faces', reconnect: 'Reconnecting' };
const CONFIDENCE = ['0.97', '0.95', '0.93', '0.96'];

// hh:mm:ss for the log, starting at 10:42:00 and moving 3 s per beat
const clock = (t) => {
  const total = 10 * 3600 + 42 * 60 + t * 3;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(Math.floor(total / 3600) % 24)}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}`;
};

const Person = ({ skin, shirt, hair }) => (
  <g>
    <path d="M28 90 C28 71 42 63 60 63 C78 63 92 71 92 90 Z" fill={shirt} />
    <rect x="54" y="50" width="12" height="15" rx="3" fill={skin} />
    <ellipse cx="60" cy="40" rx="13" ry="15.5" fill={skin} />
    <path d="M45.5 40 C44 15 76 15 74.5 40 C72 32 66 29 60 30 C54 31 48 34 45.5 40 Z" fill={hair} />
  </g>
);

// Corner brackets around a detected face, like a face-detection overlay
const FaceBox = ({ x = 44, y = 21, w = 32, h = 38 }) => {
  const c = 6;
  return (
    <path
      className="cam-brk"
      d={`M${x} ${y + c}V${y}H${x + c}M${x + w - c} ${y}H${x + w}V${y + c}M${x + w} ${y + h - c}V${y + h}H${x + w - c}M${x + c} ${y + h}H${x}V${y + h - c}`}
    />
  );
};

const ProctorConsole = () => {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.3 });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setTick((t) => t + 1), 2300);
    return () => clearInterval(id);
  }, [inView, reduced]);

  const beat = BEATS[tick % BEATS.length];
  const live = beat.states.filter((s) => s !== 'reconnect').length;
  const log = [];
  for (let t = tick; t >= 0 && t > tick - 4; t--) log.push({ t, text: BEATS[t % BEATS.length].log });

  return (
    <div
      className="pc"
      ref={ref}
      role="img"
      aria-label="Animated illustration of Arivu's live proctoring: four student webcams with face detection, a tab-switch warning, a two-faces violation and an automatic reconnect."
    >
      <div className="pc-head">
        <span><i className="pc-rec" /> Live proctoring · <b>Riverside drive</b></span>
        <span className="pc-conn">Connected · {live} live</span>
      </div>

      <div className="pc-grid">
        {STUDENTS.map((s, i) => {
          const state = beat.states[i];
          const intruder = STUDENTS[(i + 1) % STUDENTS.length];
          return (
            <div key={s.name} className={`cam cam-${state}`}>
              <svg viewBox="0 0 120 90" aria-hidden="true">
                <g className="cam-shelf">
                  <rect x="88" y="16" width="26" height="1.6" />
                  <rect x="91" y="8" width="3" height="8" />
                  <rect x="95" y="10" width="3" height="6" />
                  <circle cx="108" cy="12" r="4" />
                </g>
                {state === 'alert' && (
                  <g className="cam-intruder" transform="translate(40 12) scale(0.78)">
                    <Person {...intruder} />
                    <FaceBox />
                  </g>
                )}
                <g className="cam-bob" style={{ animationDelay: `${i * -0.7}s` }}>
                  <Person {...s} />
                  <FaceBox />
                  <text x="44" y="17.5" className="cam-conf">
                    {state === 'alert' ? 'faces: 2' : `face ${CONFIDENCE[i]}`}
                  </text>
                </g>
              </svg>
              <span className="cam-live">Live</span>
              {state === 'reconnect' && <span className="cam-overlay"><i />Reconnecting…</span>}
              <div className="cam-foot">
                <b>{s.name}</b>
                <em>{BADGE[state]}</em>
              </div>
            </div>
          );
        })}
      </div>

      <ol className="pc-log">
        {log.map((l) => (
          <li key={l.t}>
            <time>{clock(l.t)}</time>
            <span>{l.text}</span>
          </li>
        ))}
      </ol>

      <div className="pc-chips">
        <span>BlazeFace · in-browser</span>
        <span>1 check / second</span>
        <span>WebRTC peer-to-peer</span>
        <span>Never recorded</span>
      </div>
    </div>
  );
};

export default ProctorConsole;
