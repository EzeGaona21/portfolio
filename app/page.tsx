import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { CvSection } from "@/components/sections/CvSection";
import { Education } from "@/components/sections/Education";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { education } from "@/data/education";
import { site } from "@/data/site";
import { hasValue } from "@/lib/utils";

function PersonJsonLd() {
  const degree = education.find((e) => e.kind === "degree");
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.shortBio,
    url: site.url,
    image: `${site.url}${site.photo.src}`,
    ...(hasValue(site.links.email) ? { email: `mailto:${site.links.email}` } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: "AR",
    },
    sameAs: [site.links.linkedin, site.links.github].filter(hasValue),
    ...(degree?.institution
      ? { alumniOf: { "@type": "EducationalOrganization", name: degree.institution } }
      : {}),
    knowsAbout: ["Desarrollo de software", "Análisis de datos", "Automatización", "Inteligencia artificial"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <Navbar home />
      <main id="contenido">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <CvSection />
        <Contact />
      </main>
      <Footer home />
    </>
  );
}
