import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface FooterLinkProps {
  title: string;
  URL: string;
}

export function FooterLink({ title, URL }: FooterLinkProps) {
  return (
    <Link
      href={URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-0.5 hover:opacity-80 transition-opacity"
    >
      <span>{title}</span>
      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
