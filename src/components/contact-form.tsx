"use client";

import { FormEvent, useState } from "react";

type ContactState = {
  status: "idle" | "submitting" | "success" | "error";
  message: string;
};

export function ContactForm() {
  const [state, setState] = useState<ContactState>({
    status: "idle",
    message: ""
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: "submitting", message: "Preparing your message..." });

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = (await response.json()) as { message: string; mailtoUrl?: string };

      if (!response.ok) {
        throw new Error(data.message);
      }

      setState({
        status: "success",
        message: data.message
      });

      if (data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }

      event.currentTarget.reset();
    } catch (error) {
      setState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please email me directly."
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-divider bg-surface/80 p-6 shadow-soft">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm text-text-secondary">Name</span>
          <input
            name="name"
            required
            className="w-full rounded-2xl border border-divider bg-black/60 px-4 py-3 text-sm text-white outline-none transition focus:border-white/30"
            placeholder="Your name"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-text-secondary">Email</span>
          <input
            name="email"
            type="email"
            required
            className="w-full rounded-2xl border border-divider bg-black/60 px-4 py-3 text-sm text-white outline-none transition focus:border-white/30"
            placeholder="your@email.com"
          />
        </label>
      </div>
      <label className="space-y-2">
        <span className="text-sm text-text-secondary">Subject</span>
        <input
          name="subject"
          required
          className="w-full rounded-2xl border border-divider bg-black/60 px-4 py-3 text-sm text-white outline-none transition focus:border-white/30"
          placeholder="Project, role, or collaboration"
        />
      </label>
      <label className="space-y-2">
        <span className="text-sm text-text-secondary">Message</span>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full rounded-2xl border border-divider bg-black/60 px-4 py-3 text-sm text-white outline-none transition focus:border-white/30"
          placeholder="Tell me about the role, system, or problem you want to build."
        />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={state.status === "submitting"}
          className="inline-flex items-center justify-center rounded-full border border-white bg-white px-5 py-3 text-sm font-medium text-black transition hover:-translate-y-1 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {state.status === "submitting" ? "Preparing..." : "Send Message"}
        </button>
        <p
          className={`text-sm ${
            state.status === "error" ? "text-red-300" : "text-text-secondary"
          }`}
        >
          {state.message || "Submitting opens your email client with a prefilled draft."}
        </p>
      </div>
    </form>
  );
}
