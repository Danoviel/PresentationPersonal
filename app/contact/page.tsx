// TAREA punto 1: Página de contacto con meta tags SEO
import type { Metadata } from "next";
import { personalInfo } from "@/lib/data";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Ponte en contacto con ${personalInfo.name}. ¿Tienes un proyecto en mente? Escríbeme.`,
  openGraph: {
    title: "Contacto",
    description: `Ponte en contacto con ${personalInfo.name}. ¿Tienes un proyecto en mente? Escríbeme.`,
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Contacto</h1>
        <p className="mt-3 text-foreground/60">
          ¿Tienes un proyecto en mente o quieres colaborar? Déjame un mensaje y te responderé pronto.
        </p>
      </header>

      <div className="rounded-2xl border border-black/10 p-6 sm:p-8 dark:border-white/10">
        <ContactForm />
      </div>

      <div className="mt-8 text-center text-sm text-foreground/60">
        <p>
          También puedes escribirme directamente a{" "}
          <a
            href={`mailto:${personalInfo.email}`}
            className="font-medium text-foreground underline underline-offset-4"
          >
            {personalInfo.email}
          </a>
        </p>
      </div>
    </div>
  );
}
