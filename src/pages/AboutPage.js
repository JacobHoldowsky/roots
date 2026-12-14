import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ContactBand, Draft, Ext, Eyebrow, PageHead, Testimonial, TextLink } from "../components/ui";
import { aboutMimi, book, divisions, practice, testimonials, training } from "../content";
import mark from "../assets/opt/mark.webp";

const AboutPage = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <PageHead eyebrow="About Roots" title={<Draft>Getting to the root of it</Draft>} lead={practice.intro} />

      <section className="section">
        <div className="wrap">
          <div className="divisions divisions--plain">
            {divisions.map((d) => (
              <div key={d.key} className={`division division--${d.key}`}>
                <h2 className="h3">{d.longName}</h2>
                <p>{d.summary}</p>
                <TextLink to={d.path}>{d.name}</TextLink>
              </div>
            ))}
          </div>
          <p className="pull">{practice.holistic}</p>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap split split--top">
          <div className="split__media">
            <Draft block>
              <div className="portrait">
                <img src={mark} alt="" />
                <p>Portrait of Mimi to be supplied</p>
              </div>
            </Draft>
          </div>
          <div className="split__copy prose">
            <Eyebrow>{practice.therapist}</Eyebrow>
            <h2>About Mimi</h2>
            {aboutMimi.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <h3>Published author</h3>
            <p>{book.about}</p>
            <p className="podcast">
              <span>{book.podcastIntro}</span>
              <Ext href={book.podcastUrl}>{book.podcastTitle}</Ext>
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="testimonials">
        <div className="wrap">
          <div className="section__head">
            <h2>Hear it from Clients &amp; Professionals</h2>
          </div>
          <div className="quotes quotes--all">
            {testimonials.map((t) => (
              <Testimonial key={t.name} t={t} full />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist" id="training">
        <div className="wrap">
          <div className="section__head">
            <h2>Trained by the Experts</h2>
          </div>
          <div className="training">
            {training.map((g) => (
              <div key={g.area}>
                <h3>{g.area}</h3>
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
};

export default AboutPage;
