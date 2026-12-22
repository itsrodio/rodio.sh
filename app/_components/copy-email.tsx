"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailProps {
  email: string;
}

export function CopyEmail({ email }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${email}`}
      className="group relative inline-grid items-center overflow-hidden rounded-xl -mx-3 px-3 py-2 text-sm font-mono cursor-pointer transition-colors duration-200 hover:bg-current/5 hover:backdrop-blur-xs"
    >
      {/* Состояние по умолчанию */}
      <span
        className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-all duration-300 ease-out ${copied
            ? "-translate-y-full opacity-0 blur-[2px]"
            : "translate-y-0 opacity-100 blur-0"
          }`}
      >
        <span>{email}</span>
        <Copy className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
      </span>

      {/* Состояние "Скопировано" */}
      <span
        aria-hidden={!copied}
        className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-all duration-300 ease-out ${copied
            ? "translate-y-0 opacity-100 blur-0"
            : "translate-y-full opacity-0 blur-[2px]"
          }`}
      >
        <span>Copied!</span>
        <Check className="w-3.5 h-3.5" />
      </span>
    </button>
  );
}
