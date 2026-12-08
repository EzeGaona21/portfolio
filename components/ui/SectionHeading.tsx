import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  index: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({ eyebrow, index, title, description, align = "left", id }: Props) {
  const centered = align === "center";
  return (
    <div className={cn("mb-12 max-w-2xl sm:mb-16", centered && "mx-auto text-center")}>
      <Reveal>
        <p
          className={cn(
            "mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan/90",
            centered && "justify-center",
          )}
        >
          <span className="text-fg-subtle">{index}</span>
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-cyan/70 to-transparent" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 id={id} className="text-3xl font-semibold leading-[1.1] text-fg sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.12}>
          <p className="mt-5 text-base leading-relaxed text-fg-muted sm:text-lg">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
