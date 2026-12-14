import React from "react";
import { PageHead, TextLink } from "../components/ui";
import { contact, practice, wellness } from "../content";

const ContactPage = () => (
  <>
    <PageHead eyebrow={practice.therapist} title="Get in touch" lead="Contact Roots via email or text." />
    <section className="section">
      <div className="wrap">
        <div className="contactcards">
          <a className="contactcard" href={contact.smsCall}>
            <span className="eyebrow">Text</span>
            <strong>{contact.phoneDisplay}</strong>
          </a>
          <a className="contactcard" href={contact.mailto}>
            <span className="eyebrow">Email</span>
            <strong>{contact.email}</strong>
          </a>
        </div>
        <div className="divisions divisions--plain">
          <div className="division division--growth">
            <h2 className="h3">Growth &amp; Development</h2>
            <p>
              Contact Roots via email or text to set up a complimentary 10
              minute phone call. During the call, you will have the opportunity
              to express your concerns, followed by guidance on how to proceed.
            </p>
            <TextLink to="/growth-and-development">How the therapy process works</TextLink>
          </div>
          <div className="division division--wellness">
            <h2 className="h3">Health &amp; Wellness</h2>
            <p>Contact Roots via email or text {wellness.startBody}</p>
            <TextLink to="/health-and-wellness">Bodywork and herbs</TextLink>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default ContactPage;
