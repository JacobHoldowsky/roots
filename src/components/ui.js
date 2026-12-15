import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { contact } from "../content";
import { ReactComponent as LinkedInLogo } from "@fortawesome/fontawesome-free/svgs/brands/linkedin.svg";

/** Marks copy that is NOT from the current site and needs Mimi's approval. */
export const Draft = ({ children, block }) => {
  const Tag = block ? "div" : "span";
  return (
    <Tag className="draft">
      {children}
      <span className="draft__tag">Placeholder</span>
    </Tag>
  );
};

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Ext = ({ href, children, className = "" }) => (
  <a className={`ext ${className}`} href={href} target="_blank" rel="noopener noreferrer">
    {children}
    <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
      <path d="M4 2h6v6M10 2 3 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

export const LinkedIn = ({ className = "" }) => (
  <a className={`linkedin ${className}`} href={contact.linkedin} target="_blank" rel="noopener noreferrer">
    <LinkedInLogo className="linkedin__logo" aria-hidden="true" focusable="false" />
    <span>Mimi Birnbaum on LinkedIn</span>
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

export const Eyebrow = ({ children }) => <p className="eyebrow">{children}</p>;

/** Email / text call to action used at the foot of every page. */
export const ContactBand = () => (
  <section className="band" aria-labelledby="band-h">
    <div className="wrap band__in">
      <div>
        <h2 id="band-h">Set up a complimentary 10 minute phone call</h2>
        <p>
          During the call, you will have the opportunity to express your
          concerns, followed by guidance on how to proceed.
        </p>
      </div>
      <div className="band__actions">
        <a className="btn btn--light" href={contact.smsCall}>
          Text {contact.phoneDisplay}
        </a>
        <a className="btn btn--ghost-light" href={contact.mailto}>
          Email: {contact.email}
        </a>
      </div>
    </div>
  </section>
);

export const Testimonial = ({ t, full }) => (
  <figure className="quote">
    <blockquote>
      <p>{t.quote}</p>
      {full && t.more && <p>{t.more}</p>}
    </blockquote>
    <figcaption>
      <strong>{t.name}</strong>
      {t.role && <span>{t.role}</span>}
    </figcaption>
  </figure>
);

/** Certificate thumbnails with a keyboard-accessible lightbox. */
export const Certificates = ({ items, initial = 8, className = "", noun = "Certificate" }) => {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const shown = all ? items : items.slice(0, initial);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (n) => setOpen((i) => (i + n + items.length) % items.length);

  return (
    <>
      <ul className={`certs ${className}`}>
        {shown.map((c, i) => (
          <li key={c.src}>
            <button type="button" onClick={() => setOpen(i)}>
              <img src={c.src} alt="" loading="lazy" />
              <span>{c.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {items.length > initial && (
        <button type="button" className="btn btn--ghost" onClick={() => setAll(!all)}>
          {all ? "Show fewer" : `Show all ${items.length} certificates`}
        </button>
      )}
      <dialog
        ref={dialog}
        className="lightbox"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {open !== null && (
          <div className="lightbox__in">
            <img src={items[open].src} alt={`${noun}: ${items[open].title}`} />
            <div className="lightbox__bar">
              <p>{items[open].title}</p>
              <div>
                <button type="button" onClick={() => step(-1)} aria-label="Previous">←</button>
                <button type="button" onClick={() => step(1)} aria-label="Next">→</button>
                <button type="button" onClick={() => setOpen(null)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
};

export const PageHead = ({ eyebrow, title, lead, tone }) => (
  <header className={`pagehead ${tone ? `pagehead--${tone}` : ""}`}>
    <div className="wrap">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </header>
);

export const TextLink = ({ to, children }) => (
  <Link className="textlink" to={to}>
    {children} <Arrow />
  </Link>
);
