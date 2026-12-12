import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Personnel",
  description: "La direction et les services de la Direction des Zones Franches (DZF).",
};

const LEADERSHIP = [
  {
    name: "Le Ministre du MCI",
    role: "Ministère du Commerce et de l’Industrie",
    note: "Autorité de tutelle de la Direction des Zones Franches.",
    image: "/images/photo-ministre.jpg",
    alt: "Portrait officiel du Ministre du Commerce et de l’Industrie",
  },
  {
    name: "Le Directeur Général",
    role: "Direction des Zones Franches",
    note: "Pilotage stratégique et représentation institutionnelle de la DZF.",
    image: "/images/DG_DZF-3.jpg",
    alt: "Portrait du Directeur Général de la DZF",
  },
];

const DEPARTMENTS = [
  {
    title: "Direction Générale",
    description: "Coordination des services et suivi des décisions du Conseil National des Zones Franches.",
  },
  {
    title: "Affaires juridiques et réglementaires",
    description: "Instruction des dossiers d’accréditation et suivi du cadre légal.",
  },
  {
    title: "Promotion des investissements",
    description: "Relations avec les investisseurs et promotion des zones franches.",
  },
  {
    title: "Administration et finances",
    description: "Gestion administrative, financière et des ressources humaines.",
  },
];

export default function PersonnelPage() {
  return (
    <div>
      <PageHero
        eyebrow="Organisation"
        title="Personnel"
        description="La direction politique et technique de la Direction des Zones Franches."
      />

      <Container className="py-12 sm:py-16">
        <SectionHeading eyebrow="Direction" title="Instances dirigeantes" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {LEADERSHIP.map((person) => (
            <div key={person.name} className="flex gap-5 border-l-4 border-ht-blue-700 bg-panel p-6">
              <Image
                src={person.image}
                alt={person.alt}
                width={128}
                height={160}
                className="h-40 w-32 shrink-0 object-cover object-top"
              />
              <div>
                <p className="text-base text-muted">{person.role}</p>
                <p className="mt-1 text-xl font-bold text-ht-blue-900">{person.name}</p>
                <p className="mt-2 text-base">{person.note}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-16 border-t border-line pt-12">
          <SectionHeading eyebrow="Structure" title="Services et départements" />
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {DEPARTMENTS.map((dept) => (
              <li key={dept.title} className="py-5">
                <h3 className="text-lg font-bold text-ht-blue-900">{dept.title}</h3>
                <p className="mt-1 max-w-measure text-base text-muted">{dept.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}
