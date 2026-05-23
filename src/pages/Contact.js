import React from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <section>
      <h1>Contact</h1>
      <p>Get in touch via arwinboca@gmail.com.</p>
      <p>
        <Link to="/">Back to Home</Link>
      </p>
    </section>
  );
}
