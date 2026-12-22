import { ExternalLink } from "lucide-react";
import Link from "next/link";

interface ProjectProps {
  title: string;
  description: string;
  URL: string;
}

export function ProjectCard({ title, description, URL }: ProjectProps) {
  return (
    <Link
      href={URL}
      target="_blank"
      rel="noopener noreferrer"
      className="-mx-3 p-3 rounded-xl group transition-colors duration-200 hover:bg-current/5 hover:backdrop-blur-xs"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-medium tracking-[-0.03em]">{title}</h3>
        <ExternalLink className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
      </div>
      <p className="mt-1 text-sm font-medium tracking-tight opacity-90 leading-relaxed">
        {description}
      </p>
    </Link>
  );
}
