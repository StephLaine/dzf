import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez la Direction des Zones Franches (DZF)\u00a0: adresses, téléphones, e-mail et formulaire de demande.",
};

// Each number and address is its own link, so each can be tapped on its own.
const DETAILS: { label: string; items: { text: string; href?: string }[] }[] = [
  {
    label: "Adresse temporaire",
    items: [
      {
        text: "En face de l’entrée Djoumbala, rue Solon Menos, 2e impasse après le pont (7, impasse La Paix), route de Frères, Pétion-Ville, Port-au-Prince, Haïti",
      },
    ],
  },
  {
    label: "Adresse permanente",
    items: [{ text: "8, rue Légitime, Champ-de-Mars, Port-au-Prince, Haïti" }],
  },
  {
    label: "Téléphone",
    items: [
      { text: "+509 3701-7713", href: "tel:+50937017713" },
      { text: "+509 4890-2685", href: "tel:+50948902685" },
    ],
  },
  {
    label: "E-mail",
    items: [
      { text: "info@dzf.gouv.ht", href: "mailto:info@dzf.gouv.ht" },
      { text: "directionzonesfranches@gmail.com", href: "mailto:directionzonesfranches@gmail.com" },
    ],
  },
  {
    label: "Réseaux sociaux",
    items: [
      {
        text: "Page Facebook de la DZF",
        href: "https://web.facebook.com/directionzonesfranches/timeline",
      },
    ],
  },
];

export default function ContactPage() {
  return (
    <div>
      <PageHero
        title="Contacter la DZF"
        description="Une question sur l’accréditation, les avantages ou le cadre légal des zones franches&nbsp;? Adressez votre demande à nos services."
      />

      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading title="Adresser une demande" />
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>

        <aside aria-label="Coordonnées" className="space-y-8 lg:col-span-5">
          <section aria-labelledby="coordonnees-titre" className="border-t-4 border-ht-blue-700 pt-4">
            <h2 id="coordonnees-titre" className="text-xl font-bold text-ht-blue-900">
              Coordonnées de la Direction
            </h2>
            <dl className="mt-2 divide-y divide-line">
              {DETAILS.map((detail) => (
                <div key={detail.label} className="py-4">
                  <dt className="text-base font-bold text-ink">{detail.label}</dt>
                  {detail.items.map((item) => (
                    <dd key={item.text} className="mt-1 text-base [overflow-wrap:anywhere]">
                      {/* Padded so each number/address is an easy tap target on phones. */}
                      {item.href ? (
                        <a href={item.href} className="inline-block py-1.5">
                          {item.text}
                        </a>
                      ) : (
                        item.text
                      )}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="avant-titre" className="border-l-4 border-ht-blue-700 bg-panel p-5">
            <h2 id="avant-titre" className="text-lg font-bold text-ht-blue-900">
              Avant de nous écrire
            </h2>
            <p className="mt-2 text-base">
              Le formulaire de demande de statut, le guide de constitution de dossier et la liste
              des pièces à joindre sont disponibles sur la page{" "}
              <Link href="/la-dzf#documents-accreditation">Documents et formulaires</Link>.
            </p>
          </section>
        </aside>
      </Container>
    </div>
  );
}
