"use client";

import { useState } from "react";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 px-4 bg-brand-600">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to ship faster?
        </h2>
        <p className="text-brand-100 mb-10 text-lg">
          Join 10,000+ engineers already using Acme. Free to start, no credit card required.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-2 bg-white/20 text-white px-6 py-3 rounded-xl font-medium">
            <span>🎉</span> You're on the list! We'll be in touch.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl text-gray-900 text-sm outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-white text-brand-600 font-semibold text-sm hover:bg-brand-50 transition-colors"
            >
              Get early access
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
