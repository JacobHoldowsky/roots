import React from "react";
import { Certificates, ContactBand, Ext, Eyebrow, PageHead } from "../components/ui";
import { contact, growth, growthCertificates } from "../content";

export const Resources = ({ items }) => (
  <ul className="resources">
    {items.map((r) => (
      <li key={r.href}>
        <Ext href={r.href}>{r.label}</Ext>
        {r.note && <span>{r.note}</span>}
      </li>
    ))}
  </ul>
);

export const ContactLinks = () => (
  <>
    Contact Roots via <a href={contact.mailto}>email</a> or{" "}
    <a href={contact.smsCall}>text</a>{" "}
  </>
);

const GrowthPage = () => (
  <div className="tone-growth">
    <PageHead eyebrow="Roots for Growth and Development" title="Growth & Development" lead="Primarily treating infants and children." tone="growth" />

    <section className="section">
      <div className="wrap">
        <div className="section__head">
          <h2>{growth.question}</h2>
        </div>
        <ul className="checks">
          {growth.difficulties.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </section>

    <section className="section section--mist">
      <div className="wrap">
        <div className="section__head">
          <h2>{growth.focusHeading}</h2>
        </div>
        <div className="methods">
          {growth.focus.map((f, i) => (
            <article key={f.title} className="method">
              <p className="method__n">{String(i + 1).padStart(2, "0")}</p>
              <div>
                <h3>{f.title}</h3>
                {f.subtitle && <p className="meta">{f.subtitle}</p>}
                {f.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                {f.links.length > 0 && (
                  <p className="method__links">
                    <span>To learn more, please visit:</span>
                    {f.links.map((l) => (
                      <Ext key={l.href} href={l.href}>
                        {l.label}
                      </Ext>
                    ))}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section__head">
          <h2>{growth.processHeading}</h2>
        </div>
        <ol className="steps">
          {growth.steps.map((s, i) => (
            <li key={s.title}>
              <Eyebrow>Step {i + 1}</Eyebrow>
              <h3>{s.title}</h3>
              {s.meta && <p className="meta">{s.meta}</p>}
              <p>
                {i === 0 && <ContactLinks />}
                {s.body}
              </p>
            </li>
          ))}
        </ol>
        <div className="pathways">
          <div className="pathways__head">
            <Eyebrow>Step 4</Eyebrow>
            <h3>{growth.pathways.title}</h3>
            {growth.pathways.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <ul className="pathways__options">
            {growth.pathways.options.map((o) => (
              <li key={o.title}>
                <h4>{o.title}</h4>
                <p>{o.body}</p>
                {o.list && (
                  <ul>
                    {o.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <p className="pathways__close">{growth.pathways.close}</p>
        </div>
      </div>
    </section>

    <section className="section section--mist">
      <div className="wrap">
        <div className="section__head">
          <h2>Additional Certificates</h2>
        </div>
        <Certificates items={growthCertificates} />
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section__head">
          <h2>Recommended Resources</h2>
        </div>
        <Resources items={growth.resources} />
      </div>
    </section>

    <ContactBand />
  </div>
);

export default GrowthPage;
