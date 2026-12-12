import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Page introuvable",
};

// GOV.UK "page not found" pattern: say what happened and how to recover,
// without technical jargon such as "erreur 404".
export default function NotFound() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-measure">
        <h1 className="text-3xl leading-tight font-bold text-ht-blue-900 sm:text-4xl">
          Page introuvable
        </h1>
        <p className="mt-6">Si vous avez saisi l’adresse web, vérifiez qu’elle est correcte.</p>
        <p className="mt-4">
          Si vous avez collé l’adresse web, vérifiez que vous avez copié l’adresse complète.
        </p>
        <p className="mt-4">
          Si l’adresse est correcte ou si vous avez suivi un lien, la page a peut-être été
          déplacée. Vous pouvez <Link href="/">revenir à la page d’accueil</Link> ou{" "}
          <Link href="/contact">contacter la DZF</Link>.
        </p>
      </div>
    </Container>
  );
}
