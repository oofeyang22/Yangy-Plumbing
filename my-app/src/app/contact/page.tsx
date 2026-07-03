

'use client';

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const SERVICE_ID = process.env.NEXT_PUBLIC_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_KEY;

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error('Missing EmailJS environment variables. Check your .env file and restart the dev server.');
      setStatus('error');
      return;
    }

    setStatus('sending');

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(
        () => {
          setStatus('success');
          formRef.current?.reset();
        },
        (error) => {
          console.error('EmailJS Error:', error);
          setStatus('error');
        }
      );
  };

  return (
    <div className="max-w-80 md:max-w-md mx-auto p-6 bg-black rounded-lg shadow-md mt-6 mb-6">
      <h2 className="text-2xl font-bold mb-6 text-white">Contact Us</h2>

      <form ref={formRef} onSubmit={sendEmail} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-white">Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full mt-1 p-2 border rounded border-white bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full mt-1 p-2 border rounded border-white bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white">Message</label>
          <textarea
            name="message"
            required
            rows={4}
            className="w-full mt-1 p-2 border rounded border-white bg-gray-100"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full bg-white text-black py-2 rounded font-medium hover:bg-gray-500 hover:text-white disabled:bg-gray-400 cursor-pointer"
        >
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </button>
      </form>

      {status === 'success' && (
        <p className="mt-4 text-green-600 font-medium">Thank you! Your message has been sent.</p>
      )}
      {status === 'error' && (
        <p className="mt-4 text-red-600 font-medium">Something went wrong. Please try again later.</p>
      )}
    </div>
  );
}
