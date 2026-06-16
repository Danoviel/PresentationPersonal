// Parte 3.2: Tarjeta de proyecto optimizada con next/image
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-xl border border-black/10 bg-background transition-shadow hover:shadow-lg dark:border-white/10"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-foreground px-2.5 py-1 text-xs font-semibold text-background">
            Destacado
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-foreground/60">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-foreground/5 px-2 py-1 text-xs text-foreground/70"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
