import React from "react";
import { Certificates, Ext, PageHead } from "../components/ui";
import { contact, img, wellness, wellnessCertificates } from "../content";
import { ContactLinks, Resources } from "./GrowthPage";
import { ReactComponent as XRay } from "@fortawesome/fontawesome-free/svgs/solid/x-ray.svg";
import { ReactComponent as Viruses } from "@fortawesome/fontawesome-free/svgs/solid/viruses.svg";
import { ReactComponent as PersonDress } from "@fortawesome/fontawesome-free/svgs/solid/person-dress.svg";
import { ReactComponent as Utensils } from "@fortawesome/fontawesome-free/svgs/solid/utensils.svg";
import { ReactComponent as UserDoctor } from "@fortawesome/fontawesome-free/svgs/solid/user-doctor.svg";
import { ReactComponent as Brain } from "@fortawesome/fontawesome-free/svgs/solid/brain.svg";
import { ReactComponent as PersonWalking } from "@fortawesome/fontawesome-free/svgs/solid/person-walking.svg";
import { ReactComponent as Hands } from "@fortawesome/fontawesome-free/svgs/solid/hands.svg";
import { ReactComponent as Droplet } from "@fortawesome/fontawesome-free/svgs/solid/droplet.svg";
import { ReactComponent as Leaf } from "@fortawesome/fontawesome-free/svgs/solid/leaf.svg";

// The same icons the current live site uses for each category.
const icons = {
  "x-ray": XRay, viruses: Viruses, "person-dress": PersonDress, utensils: Utensils, "user-doctor": UserDoctor,
  brain: Brain, "person-walking": PersonWalking, hands: Hands, droplet: Droplet, leaf: Leaf,
};
const Icon = ({ name }) => {
  const C = icons[name];
  return <C className="icon" aria-hidden="true" focusable="false" />;
};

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
              <Icon name={c.icon} />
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
          {wellness.methods.map((m) => (
            <article key={m.title} className="method">
              <p className="method__n method__n--icon">
                <Icon name={m.icon} />
              </p>
              <div>
                <h3>{m.title}</h3>
                {m.tagline && <p className="method__tagline">{m.tagline}</p>}
                <p>{m.body}</p>
                {m.link && (
                  <p className="method__links">
                    {m.logo && <img className="method__logo" src={img(m.logo)} alt="" loading="lazy" />}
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
