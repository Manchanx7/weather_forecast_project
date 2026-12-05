import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main className="page-shell contact-page">
      <section className="contact-intro">
        <p className="eyebrow">WE’RE LISTENING</p>
        <h1>Say hello.</h1>
        <p className="lead">Have a question or a thought about Skycast? Leave a note below.</p>
        <div className="contact-aside"><span aria-hidden="true">✳</span><p>Your message stays in this demo. The form does not send data to a server.</p></div>
      </section>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field"><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" type="text" autoComplete="name" required /></div>
        <div className="form-field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required /></div>
        <div className="form-field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" required /></div>
        <button className="primary-button" type="submit">Send message <span aria-hidden="true">↗</span></button>
        {submitted && <p className="success-message" role="status">Thanks for trying the demo. Your message was not sent.</p>}
      </form>
    </main>
  );
}
