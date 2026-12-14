import React from "react";
import { Certificates, Ext, PageHead } from "../components/ui";
import { contact, wellness, wellnessCertificates } from "../content";
import { ContactLinks, Resources } from "./GrowthPage";

const WellnessPage = () => (
  <>
    <PageHead eyebrow="Roots for Health and Wellness" title="Health & Wellness" lead={wellness.methodsHeading} />

    <section className="section">
      <div className="wrap">
        <div className="section__head">
          <h2>{wellness.question}</h2>
        </div>
        <ul className="concerns">
          {wellness.concerns.map((c) => (
            <li key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.examples}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="section section--mist">
      <div className="wrap">
        <div className="section__head">
          <h2>{wellness.methodsHeading}</h2>
        </div>
        <div className="methods">
          {wellness.methods.map((m, i) => (
            <article key={m.title} className="method">
              <p className="method__n">{String(i + 1).padStart(2, "0")}</p>
              <div>
                <h3>{m.title}</h3>
                {m.tagline && <p className="method__tagline">{m.tagline}</p>}
                <p>{m.body}</p>
                {m.link && (
                  <p className="method__links">
                    <Ext href={m.link.href}>{m.link.label}</Ext>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap start">
        <div>
          <h2>{wellness.startHeading}</h2>
          <p className="lead">
            <ContactLinks />
            {wellness.startBody}
          </p>
          <p>{wellness.startClose}</p>
        </div>
        <div className="actions actions--stack">
          <a className="btn" href={contact.sms}>
            Text {contact.phoneDisplay}
          </a>
          <a className="btn btn--ghost" href={contact.mailto}>
            {contact.email}
          </a>
        </div>
      </div>
    </section>

    <section className="section section--mist">
      <div className="wrap">
        <div className="section__head">
          <h2>Certificates</h2>
        </div>
        <Certificates items={wellnessCertificates} />
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section__head">
          <h2>Recommended Resources</h2>
        </div>
        <Resources items={wellness.resources} />
      </div>
    </section>
  </>
);

export default WellnessPage;
