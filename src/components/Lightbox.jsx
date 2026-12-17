import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';

// Full-screen screenshot viewer. Esc closes, arrow keys move, Tab stays inside.
const Lightbox = ({ title, base, screens, index, onIndex, onClose, accent }) => {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const n = screens.length;
  const shot = screens[index];

  // Lock page scroll while open, and hand focus back to the opener on close.
  useEffect(() => {
    const opener = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onIndex((index + 1) % n);
      else if (e.key === 'ArrowLeft') onIndex((index - 1 + n) % n);
      else if (e.key === 'Tab') {
        const items = dialogRef.current.querySelectorAll('button');
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, n, onIndex, onClose]);

  const go = (e, d) => {
    e.stopPropagation();
    onIndex((index + d + n) % n);
  };

  return createPortal(
    <div
      className="lightbox"
      data-accent={accent}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screens`}
      ref={dialogRef}
      onClick={onClose}
    >
      <button type="button" className="lb-btn lb-close" ref={closeRef} onClick={onClose} aria-label="Close">
        <FaTimes />
      </button>
      <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
        <img key={shot.file} src={`${base}/${shot.file}.webp`} alt={shot.caption} />
        <figcaption><span>{index + 1} / {n}</span>{shot.caption}</figcaption>
      </figure>
      <button type="button" className="lb-btn lb-prev" onClick={(e) => go(e, -1)} aria-label="Previous screen">
        <FaChevronLeft />
      </button>
      <button type="button" className="lb-btn lb-next" onClick={(e) => go(e, 1)} aria-label="Next screen">
        <FaChevronRight />
      </button>
    </div>,
    document.body
  );
};

export default Lightbox;
