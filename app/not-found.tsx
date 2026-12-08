import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main id="contenido" className="flex min-h-dvh items-center">
      <Container className="text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-cyan/90">Error 404</p>
        <h1 className="text-gradient mt-4 text-6xl font-semibold sm:text-8xl">Página no encontrada</h1>
        <p className="mx-auto mt-6 max-w-md text-fg-muted">
          La página que buscás no existe o fue movida.
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/">
            <ArrowLeft size={16} /> Volver al inicio
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
