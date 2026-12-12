import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import NewsItem from "@/components/NewsItem";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Activités et publications",
  description:
    "Communiqués, publications et sessions du Conseil National des Zones Franches en Haïti.",
};

// Only entries whose content exists somewhere on the site are links; the
// others are listed by title until their article is published.
const ACTIVITIES: { title: string; tag: string; href?: string }[] = [
  { title: "Installation du Ministre du Commerce et de l’Industrie", tag: "Institutionnel" },
  {
    title: "Pourquoi Haïti est une terre d’opportunités pour les investisseurs ?",
    tag: "Investissement",
  },
  { title: "Nouveaux emplois créés dans les zones franches", tag: "Emploi" },
  {
    title: "Bon à savoir : autorisation d’utilisateur de zones franches",
    tag: "Réglementation",
    href: "/la-dzf#documents-accreditation",
  },
  {
    title: "Lois et arrêtés sur les zones franches",
    tag: "Cadre légal",
    href: "/la-dzf#cadre-legal",
  },
  { title: "Bulletin d’information (brochure)", tag: "Publication" },
  { title: "Session ordinaire du CNZF", tag: "CNZF" },
  { title: "Session extraordinaire du CNZF", tag: "CNZF" },
  { title: "Point de presse de la Direction", tag: "Communiqué" },
  {
    title: "Procédure d’accréditation des utilisateurs",
    tag: "Réglementation",
    href: "/la-dzf#documents-accreditation",
  },
  { title: "Cocktail de presse du Premier Sommet", tag: "Événement" },
];

export default function ActivitesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Actualités"
        title="Activités et publications"
        description="Communiqués, sessions du Conseil National des Zones Franches et documents de référence."
      />

      <Container className="py-12 sm:py-16">
        <section>
          <SectionHeading title="Une direction très active pour le développement d’Haïti" />
          <div className="mt-6 max-w-measure space-y-5">
            <p>
              Principal moteur de la création d’emplois durables en Haïti, la Direction des Zones
              Franches (DZF) fait un effort majeur pour attirer des investissements dans son
              secteur et pourvoir des emplois à la main-d’œuvre du pays. Avec un environnement
              d’affaires de plus en plus favorable, on est en droit d’affirmer qu’Haïti devient de
              plus en plus attractive pour les investisseurs qui y constatent l’évolution positive
              et indéniable du pays.
            </p>
            <p>
              La nouvelle classe moyenne qui émerge du fait du développement du pays constitue
              dorénavant des relais de croissance pour les groupes internationaux. De plus, les
              jeunes Haïtiens formés à l’étranger prennent aujourd’hui le pari du retour, tandis
              que l’intérêt du pays pour les nouvelles technologies donne une réelle opportunité à
              nos entreprises multimédia.
            </p>
            <p>
              Contrairement à une idée largement répandue, Haïti n’est pas un terrain économique
              plus risqué qu’un autre pour le développement de projets dûment structurés et
              accompagnés. Les études récentes démontrent au contraire que les risques et retours
              sur investissements y sont largement comparables à ceux rencontrés dans le cadre
              d’investissements réalisés dans d’autres zones économiques émergentes.
            </p>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-12">
          <SectionHeading eyebrow="Publications et médias" title="Publications et communiqués" />
          <div className="mt-8 max-w-3xl border border-line p-6">
            {ACTIVITIES.map((item) => (
              <NewsItem key={item.title} title={item.title} tag={item.tag} href={item.href} />
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
