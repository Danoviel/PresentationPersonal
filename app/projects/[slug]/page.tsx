// Parte 1.6: Detalle de proyecto con meta tags dinámicos
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

// Pre-genera las rutas estáticas de cada proyecto (SEO + rendimiento)
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Meta tags dinámicos por proyecto
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Proyecto no encontrado" };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.image, width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/projects" className="text-sm text-foreground/60 hover:text-foreground">
        ← Volver a proyectos
      </Link>

      <div className="relative mt-6 aspect-video overflow-hidden rounded-xl">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>

      <h1 className="mt-8 text-4xl font-bold tracking-tight">{project.title}</h1>
      <p className="mt-3 text-lg text-foreground/70">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-foreground/5 px-3 py-1 text-sm text-foreground/70"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-8 flex gap-3">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Ver demo
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-foreground/20 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-foreground/5"
        >
          Código en GitHub
        </a>
      </div>
    </article>
  );
}
