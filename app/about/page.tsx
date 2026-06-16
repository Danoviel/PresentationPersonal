// Parte 3.3: Página About optimizada (imágenes con lazy loading)
import type { Metadata } from "next";
import Image from "next/image";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}.`,
  openGraph: {
    title: "Sobre mí",
    description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}.`,
  },
};

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "Git",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
        <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl">
          <Image
            src={personalInfo.avatar}
            alt={personalInfo.name}
            fill
            loading="lazy"
            sizes="160px"
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold tracking-tight">{personalInfo.name}</h1>
          <p className="mt-1 text-xl text-foreground/70">{personalInfo.title}</p>
          <p className="mt-4 text-foreground/60">{personalInfo.description}</p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Sobre mí</h2>
        <p className="mt-3 leading-relaxed text-foreground/70">
          Soy un desarrollador full stack con pasión por construir aplicaciones web rápidas,
          accesibles y bien optimizadas. Me enfoco en escribir código limpio aplicando buenas
          prácticas de arquitectura, rendimiento y SEO.
        </p>
        <p className="mt-3 leading-relaxed text-foreground/70">
          Disfruto aprender haciendo y resolver problemas reales con tecnología moderna, desde el
          diseño de la interfaz hasta la infraestructura del backend.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Tecnologías</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg bg-foreground/5 px-3 py-1.5 text-sm text-foreground/70"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
