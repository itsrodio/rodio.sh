export const SITE = {
  url: "https://rodio.sh",
  domain: "rodio.sh",
  email: "hey@rodio.sh",
  name: "Nikita Rodionov",
  handle: "rodio",
  githubHandle: "itsrodio",
  role: "Full-Stack Engineer",
  title: "Nikita Rodionov · Full-Stack Engineer",
  description:
    "Full-stack engineer building developer tools, local-first apps, and AI workflows. Creator of LoRA Studio and FrameIt.",
  shortDescription:
    "Full-stack engineer building developer tools, local-first apps, and AI workflows.",
  themeColor: "#f1f5f9",
  accentColor: "#2d68c4",
  lastModified: "2026-12-22",
} as const;

export const SOCIAL_LINKS = [
  {
    title: "GitHub",
    url: "https://github.com/itsrodio",
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/itsrodio/",
  },
] as const;

export const PROJECTS = [
  {
    title: "LoRA Studio",
    description:
      "Local-first desktop workspace for preparing image datasets & configuring LoRA training runs.",
    url: "https://github.com/itsrodio/lora-studio",
  },
  {
    title: "FrameIt",
    description: "Cross browser extension for Designers & Frontend Devs.",
    url: "https://github.com/itsrodio/frame-it",
  },
] as const;
