"use client";

import { useEffect, useState } from "react";

const roles = [
  "AI Agents",
  "RAG Pipelines",
  "LLM Systems",
  "DevOps Automation",
  "Cloud-Native Delivery"
];

export function TypingRoles() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[index];
    const timeout = setTimeout(
      () => {
        if (!isDeleting && displayed.length < currentRole.length) {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
          return;
        }

        if (!isDeleting && displayed.length === currentRole.length) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && displayed.length > 0) {
          setDisplayed(currentRole.slice(0, displayed.length - 1));
          return;
        }

        setIsDeleting(false);
        setIndex((current) => (current + 1) % roles.length);
      },
      isDeleting ? 45 : displayed === currentRole ? 1200 : 90
    );

    return () => clearTimeout(timeout);
  }, [displayed, index, isDeleting]);

  return (
    <div className="inline-flex min-h-8 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-text-secondary backdrop-blur">
      <span className="h-2 w-2 rounded-full bg-white/70" />
      <span className="font-medium text-white">{displayed}</span>
      <span className="typing-caret" aria-hidden>
        |
      </span>
    </div>
  );
}
