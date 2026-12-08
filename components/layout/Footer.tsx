import { ArrowUp, Mail } from "lucide-react";
import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { hasValue } from "@/lib/utils";

export function Footer({ home = false }: { home?: boolean }) {
  const socials = [
    hasValue(site.links.github) && { href: site.links.github, label: "GitHub", icon: <GithubIcon size={16} /> },
    hasValue(site.links.linkedin) && { href: site.links.linkedin, label: "LinkedIn", icon: <LinkedinIcon size={16} /> },
    hasValue(site.links.email) && { href: `mailto:${site.links.email}`, label: "Email", icon: <Mail size={16} /> },
  ].filter((s): s is { href: string; label: string; icon: React.ReactElement } => Boolean(s));

  return (
    <footer className="hairline-top relative mt-10 py-10">
      <Container className="flex flex-col items-center justify-between gap-6 text-sm text-fg-subtle sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display font-medium text-fg-muted">{site.name}</p>
          <p className="mt-1">
            {site.role} · {site.location.short}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              {s.icon}
            </a>
          ))}
          <Link
            href={home ? "#inicio" : "/"}
            aria-label="Volver arriba"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <ArrowUp size={16} />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
