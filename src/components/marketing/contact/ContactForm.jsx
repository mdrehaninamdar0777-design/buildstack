"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const TOPICS = [
  { value: "general", label: "General Inquiry" },
  { value: "support", label: "Technical Support" },
  { value: "feedback", label: "Product Feedback" },
  { value: "bug", label: "Report an Issue" },
];

export default function ContactForm({ initialTopic = "general" }) {
  const normalizedTopic = TOPICS.some((t) => t.value === initialTopic)
    ? initialTopic
    : "general";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: normalizedTopic,
    message: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setError("Please enter a message of at least 10 characters.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-xs sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-neutral-900">
          Thank you for reaching out
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-neutral-600">
          Your inquiry under{" "}
          <span className="font-semibold text-neutral-900">
            {TOPICS.find((t) => t.value === formData.topic)?.label}
          </span>{" "}
          has been validated in this preview session. Direct email delivery is not configured in V1 yet—for immediate guidance, explore the Support Center.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              email: "",
              topic: normalizedTopic,
              message: "",
            });
          }}
          className="mt-6 inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-900 transition hover:bg-neutral-50"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <h2 className="text-xl font-bold text-neutral-900">Send a message</h2>
      <p className="mt-1 text-sm text-neutral-500">
        Share feedback, report an issue, or let us know how we can improve BuildStack.
      </p>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <div className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold text-neutral-800"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              maxLength={120}
              className="mt-1.5 h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold text-neutral-800"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              maxLength={160}
              className="mt-1.5 h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-semibold text-neutral-800"
          >
            Topic
          </label>
          <select
            id="contact-topic"
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            className="mt-1.5 h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-neutral-900 outline-none transition focus:border-neutral-900"
          >
            {TOPICS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold text-neutral-800"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us what you need help with or what you would like to see..."
            maxLength={2000}
            className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white p-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-black px-6 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            <Send className="h-4 w-4" />
            Submit Message
          </button>
        </div>
      </div>
    </form>
  );
}
