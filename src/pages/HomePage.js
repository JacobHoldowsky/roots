import React from "react";
import { Link } from "react-router-dom";
import { Arrow, ContactBand, Draft, Ext, Eyebrow, Testimonial, TextLink } from "../components/ui";
import { book, credentials, divisions, institutes, practice, testimonials } from "../content";
import mark from "../assets/opt/mark.webp";
import cover from "../assets/opt/book-cover.webp";

const featured = [testimonials[3], testimonials[6], testimonials[2]];

const HomePage = () => (
  <>
    <section className="hero">
      <div className="wrap hero__in">
        <div className="hero__copy">
          <Eyebrow>
            Roots Occupational Therapy · {practice.therapist}
          </Eyebrow>
          <h1>
            Live your life <em>to the fullest</em>
          </h1>
          <p className="lead">{practice.intro}</p>
          <div className="actions">
            <Link className="btn" to="/contact">
              Set up a complimentary call <Arrow />
            </Link>
            <TextLink to="/about">About Mimi</TextLink>
          </div>
        </div>
        <div className="hero__art" aria-hidden="true">
          <span className="dot dot--a" />
          <span className="dot dot--b" />
          <span className="dot dot--c" />
          <img src={mark} alt="" width="900" height="1216" />
        </div>
      </div>
    </section>

    <section className="facts" aria-label="Mimi’s training">
      <dl className="wrap facts__in">
        {credentials.map((c) => (
          <div key={c.label}>
            <dt>{c.figure}</dt>
            <dd>{c.label}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section__head">
          <Eyebrow>Roots consists of two divisions</Eyebrow>
          <h2>
            <Draft>Two ways Roots can help</Draft>
          </h2>
        </div>
        <div className="divisions">
          {divisions.map((d) => (
            <Link key={d.key} to={d.path} className={`division division--${d.key}`}>
              <p className="division__who">{d.who}</p>
              <h3>{d.name}</h3>
              <p>{d.summary}</p>
              <span className="textlink">
                Explore {d.name} <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="section section--mist">
      <div className="wrap split">
        <div className="split__media">
          <img className="cover" src={cover} alt={`Book cover: ${book.title}, written by Mimi Birnbaum, OTR/L`} width="1100" height="1134" loading="lazy" />
        </div>
        <div className="split__copy">
          <Eyebrow>{book.kicker}</Eyebrow>
          <h2>{book.title}</h2>
          <p className="lead">{book.coverLine}</p>
          <p>{book.about}</p>
          <p className="meta">{book.audience}</p>
          <div className="actions">
            <Ext className="btn" href={book.url}>
              {book.urlLabel}
            </Ext>
          </div>
          <p className="podcast">
            <span>{book.podcastIntro}</span>
            <Ext href={book.podcastUrl}>{book.podcastTitle}</Ext>
          </p>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="section__head section__head--row">
          <h2>Hear it from Clients &amp; Professionals</h2>
          <TextLink to="/about#testimonials">Read all {testimonials.length}</TextLink>
        </div>
        <div className="quotes">
          {featured.map((t) => (
            <Testimonial key={t.name} t={t} />
          ))}
        </div>
      </div>
    </section>

    <section className="section section--tight">
      <div className="wrap">
        <div className="section__head section__head--row">
          <h2 className="h3">Trained by the Experts</h2>
          <TextLink to="/about#training">See Mimi’s training</TextLink>
        </div>
        <ul className="logos">
          {institutes.map((i) => (
            <li key={i.name}>
              <img src={i.src} alt={i.name} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>

    <ContactBand />
  </>
);

export default HomePage;
