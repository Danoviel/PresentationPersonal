// Parte 1.5: Página de proyectos con meta tags
import type { Metadata } from "next";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Explora todos mis proyectos de desarrollo web full stack.",
  openGraph: {
    title: "Proyectos",
    description: "Explora todos mis proyectos de desarrollo web full stack.",
  },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">Proyectos</h1>
        <p className="mt-2 text-foreground/60">
          Una selección de los proyectos en los que he trabajado.
        </p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
