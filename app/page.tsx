// Parte 1.4: Página de inicio
import Image from "next/image";
import Link from "next/link";
import { personalInfo, projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 py-20 text-center">
        <div className="relative h-32 w-32 overflow-hidden rounded-full ring-2 ring-foreground/10">
          <Image
            src={personalInfo.avatar}
            alt={personalInfo.name}
            fill
            priority
            sizes="128px"
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{personalInfo.name}</h1>
          <p className="mt-2 text-xl text-foreground/70">{personalInfo.title}</p>
        </div>
        <p className="max-w-xl text-foreground/60">{personalInfo.description}</p>
        <div className="flex gap-3">
          <Link
            href="/projects"
            className="rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Ver proyectos
          </Link>
          <Link
            href="/about"
            className="rounded-lg border border-foreground/20 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-foreground/5"
          >
            Sobre mí
          </Link>
        </div>
      </section>

      {/* Proyectos destacados */}
      <section className="pb-20">
        <h2 className="mb-6 text-2xl font-bold">Proyectos destacados</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
