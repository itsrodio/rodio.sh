import { ProjectCard } from "./_components/project-card";
import { FooterLink } from "./_components/footer-link";
import { PROJECTS, SITE, SOCIAL_LINKS } from "./lib/constants";
import { CopyEmail } from "./_components/copy-email";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  alternateName: [SITE.handle, SITE.githubHandle],
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: SITE.role,
  description: SITE.description,
  sameAs: SOCIAL_LINKS.map((link) => link.url),
};

export default async function Home() {
  const year = await getYear();

  return (
    <div className="min-h-screen w-full max-w-5xl flex flex-col pt-36 pb-10">
      <main className="flex-1 flex flex-col items-center">
        {/* Hero */}
        <section className="w-full text-center mb-24">
          <div className="inline-block">
            <h1 className="text-6xl sm:text-8xl md:text-[7.5rem] font-semibold tracking-tight-6 leading-none">
              Figuring things out.
            </h1>
          </div>
          <p className="mt-5 text-lg sm:text-2xl font-normal tracking-[-0.02em] opacity-90">
            I build tools and AI workflows while figuring out what I want to do next.
          </p>
        </section>

        {/* Work */}
        <section className="w-full max-w-150">
          <h2 className="text-3xl font-semibold pb-2 border-b border-current/40 mb-6">
            Work
          </h2>
          <div className="flex flex-col gap-2">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.url}
                title={project.title}
                description={project.description}
                URL={project.url}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 flex flex-col items-center gap-4 font-medium">
        <div className="flex items-center justify-center gap-8 text-base">
          {SOCIAL_LINKS.map((link) => (
            <FooterLink key={link.url} title={link.title} URL={link.url} />
          ))}
          <CopyEmail email={SITE.email} />
        </div>

        <p className="text-xs font-mono opacity-90">
          Built by {SITE.handle} · {year}
        </p>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
