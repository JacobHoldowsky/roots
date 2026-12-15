import React from "react";
import { Link } from "react-router-dom";
import { contact, practice } from "../content";
import { LinkedIn } from "./ui";
import mark from "../assets/opt/mark-small.webp";

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap site-footer__in">
      <div className="site-footer__brand">
        <img src={mark} alt="" width="36" height="48" />
        <p className="site-footer__name">Roots Occupational Therapy</p>
        <p>{practice.therapist}</p>
        <p className="site-footer__tag">{practice.tagline}</p>
      </div>
      <nav aria-label="Footer">
        <Link to="/about">About</Link>
        <Link to="/growth-and-development">Growth &amp; Development</Link>
        <Link to="/health-and-wellness">Health &amp; Wellness</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <div className="site-footer__contact">
        <p>
          Email: <a href={contact.mailto}>{contact.email}</a>
        </p>
        <p>
          Text: <a href={contact.sms}>{contact.phoneDisplay}</a>
        </p>
        <LinkedIn />
      </div>
    </div>
    <div className="wrap site-footer__legal">
      © {new Date().getFullYear()} Roots Therapy. All rights reserved.
    </div>
  </footer>
);

export default Footer;
