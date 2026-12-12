import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import DocumentCard from "@/components/DocumentCard";
import {
  ACCREDITATION_DOCUMENTS,
  INVESTMENT_DOCUMENTS,
  LEGAL_FRAMEWORK_DOCUMENTS,
} from "@/lib/documents";

export const metadata: Metadata = {
  title: "La DZF",
  description:
    "Présentation, cadre légal, missions et procédure d’accréditation de la Direction des Zones Franches en Haïti.",
};

const CONTENTS = [
  { id: "presentation", label: "Présentation" },
  { id: "importance", label: "Importance des zones franches" },
  { id: "objectif", label: "Objectif de la zone franche commerciale" },
  { id: "cadre-legal", label: "Cadre légal" },
  { id: "missions", label: "Nos missions" },
  { id: "secteurs", label: "Secteurs d’activité" },
  { id: "documents-accreditation", label: "Documents et formulaires" },
  { id: "ressources-investisseurs", label: "Ressources pour investisseurs" },
];

const MISSIONS = [
  {
    title: "Promotion",
    description:
      "Faire connaître le régime des zones franches haïtiennes auprès des investisseurs locaux et internationaux.",
  },
  {
    title: "Encadrement réglementaire",
    description:
      "Instruire les demandes d’accréditation et veiller au respect du cadre légal applicable aux zones franches.",
  },
  {
    title: "Suivi et accompagnement",
    description:
      "Accompagner les utilisateurs de zones franches tout au long de leur implantation et de leurs activités.",
  },
  {
    title: "Appui institutionnel",
    description:
      "Assurer le secrétariat technique du Conseil National des Zones Franches (CNZF) et coordonner ses sessions.",
  },
];

const ADVANTAGES = [
  "Un régime douanier spécial",
  "Un régime fiscal attrayant",
  "Assouplissement de la législation du travail",
  "Subvention d’incitation à la création d’emplois",
  "Exonération totale d’impôt sur les revenus générés par les investissements dans les zones franches industrielles pendant dix (10) ans",
  "Déduction des valeurs investies dans une zone franche, avec interdiction de vendre le titre pendant cinq (5) ans à compter de la date de l’investissement",
];

const SECTORS = [
  {
    title: "Industrie textile et confection",
    image: "/images/secteur-textile-production.jpg",
    alt: "Usine textile en pleine production",
  },
  {
    title: "Confection et assemblage",
    image: "/images/secteur-textile-atelier.jpg",
    alt: "Atelier de confection avec des piles de vêtements bleu marine",
  },
  {
    title: "Finition et contrôle qualité",
    image: "/images/secteur-textile-finition.jpg",
    alt: "Couturier ajustant un pantalon sur un mannequin",
  },
  {
    title: "Services de santé",
    image: "/images/secteur-sante-ophtalmologie.jpg",
    alt: "Examen ophtalmologique dans une salle médicale",
  },
  {
    title: "Services industriels",
    image: "/images/secteur-services-laverie.jpg",
    alt: "Laverie industrielle équipée d’une machine grand format",
  },
];

const RELATED = [
  { label: "Personnel et structure", href: "/personnel" },
  { label: "Sessions du CNZF et publications", href: "/activites" },
  { label: "Contacter la DZF", href: "/contact" },
];

const PROSE = "mt-6 max-w-measure space-y-5";

export default function LaDzfPage() {
  return (
    <div>
      <PageHero
        eyebrow="Qui sommes-nous"
        title="La Direction des Zones Franches"
        description="Direction technique déconcentrée du Ministère du Commerce et de l’Industrie, dédiée à la promotion et à l’encadrement des zones franches en Haïti."
      />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {/* GOV.UK contents list: lets readers jump through a long page. */}
            <nav aria-labelledby="sommaire-titre">
              <h2 id="sommaire-titre" className="text-lg font-bold text-ink">
                Sur cette page
              </h2>
              <ol className="mt-3 space-y-2 text-base">
                {CONTENTS.map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <span aria-hidden="true" className="text-muted">
                      —
                    </span>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </nav>

            <section className="border-t border-line pt-10">
              <SectionHeading id="presentation" title="Présentation de la Direction des Zones Franches" />
              <figure className="mt-6 max-w-measure">
                <Image
                  src="/images/s-ordinaire.JPG"
                  alt="Membres du Conseil réunis autour de la table de séance"
                  width={640}
                  height={480}
                  className="h-auto w-full border border-line"
                />
                <figcaption className="mt-2 text-base text-muted">
                  Session ordinaire du Conseil National des Zones Franches (CNZF).
                </figcaption>
              </figure>
              <div className={PROSE}>
                <p>
                  La gestion de l’établissement et du fonctionnement des zones franches en Haïti
                  est confiée à une direction techniquement déconcentrée, créée à cet effet au sein
                  du Ministère du Commerce et de l’Industrie (MCI) par la loi du 9&nbsp;juillet
                  2002 portant sur les zones franches, laquelle est dénommée{" "}
                  <strong>Direction des Zones Franches (DZF)</strong>.
                </p>
                <p>
                  Cette direction assure le secrétariat technique du Conseil National des Zones
                  Franches (CNZF). Elle assure également l’exécution des décisions prises par le
                  CNZF. Actuellement, la DZF, avec le support inconditionnel du MCI, a mis en place
                  un dispositif fortement incitatif pour attirer les investisseurs étrangers.
                  Uniquement destiné aux entreprises entièrement tournées vers des activités
                  exportatrices, le régime haïtien de zone franche offre des avantages importants
                  aux entreprises agréées.
                </p>
                <p>
                  Il est ouvert à trois (3) catégories d’activités&nbsp;: l’industrie, le commerce
                  et les services (généraux et spécifiques). Le régime de zone franche privilégie
                  la zone franche industrielle et agricole afin de stopper le déclin de l’activité
                  agricole et dynamiser l’économie. Pour y parvenir, la DZF allie une grande
                  souplesse afin de créer un environnement propice à l’investissement.
                </p>
                <p>
                  Il ne fait aucun doute que les zones franches ont été créées en tant qu’outils de
                  planification pour aider au développement économique. En Haïti, elles présentent
                  de nombreux avantages et stimulent l’investissement dans certaines régions du
                  pays. Actuellement, de nouvelles zones franches sont sur le point de voir le jour
                  et beaucoup d’autres encore émergeront dans les années à venir. L’objectif ultime
                  de cette démarche est de rendre ces investissements profitables pour stimuler
                  davantage l’économie haïtienne.
                </p>
              </div>
            </section>

            <section className="border-t border-line pt-10">
              <SectionHeading id="importance" title="Importance du développement des zones franches" />
              <div className={PROSE}>
                <p>
                  Les zones franches (ZF) se sont multipliées ces quarante (40) dernières années
                  dans le monde comme un instrument de développement et de croissance. Déjà
                  largement utilisées en Asie et en Amérique latine dans les années&nbsp;70, elles
                  se sont répandues en une vingtaine d’années en Afrique et dans les économies en
                  transition. Plus récemment, plusieurs grands marchés émergents comme la Chine,
                  l’Inde et la Russie ont adopté de nouvelles législations sur les ZF pour répondre
                  à l’évolution des politiques industrielles et commerciales. La création de telles
                  zones concerne non seulement l’industrie manufacturière traditionnelle, mais
                  aussi, de plus en plus, le secteur des services. Plus de 100&nbsp;pays appliquent
                  actuellement, sous une forme ou sous une autre, des mesures en faveur de zones
                  spéciales pour la fourniture de biens et de services aux marchés étrangers.
                </p>
                <p>
                  Il ne fait aucun doute que les ZF peuvent contribuer utilement au développement
                  d’un pays et ouvrir la voie des réformes si elles sont intégrées dans une
                  stratégie nationale globale et complétées par d’autres politiques. Elles peuvent
                  être particulièrement utiles dans les pays qui mettent en œuvre une libéralisation
                  progressive des échanges, en atténuant les effets défavorables de droits de
                  douane élevés sur les exportations, en facilitant la création d’un secteur
                  d’exportation et en améliorant la balance commerciale du pays.
                </p>
                <p>
                  Imbue du rôle clé que les zones franches peuvent jouer en termes de débouchés,
                  Haïti a merveilleusement bien répondu à la demande du capitalisme mondial en
                  mettant en œuvre les dispositions nécessaires pour devenir une destination
                  importante pour les investissements dans la région. Aujourd’hui, la stratégie de
                  développement des zones franches, en tant qu’outil de planification de
                  développement économique, est devenue pour Haïti le meilleur moyen de parvenir à
                  une création massive d’emplois. D’où l’importance du développement des zones
                  franches commerciales dans le pays.
                </p>
              </div>
            </section>

            <section className="border-t border-line pt-10">
              <SectionHeading id="objectif" title="Objectif de la zone franche commerciale en Haïti" />
              <div className={PROSE}>
                <p>
                  Créer une zone franche commerciale en Haïti est un moyen d’offrir, d’une part,
                  une opportunité aux commerçants haïtiens de se ravitailler chez eux avec la
                  monnaie locale et en toute sécurité, d’autre part, offrir aux investisseurs venus
                  d’horizons divers une opportunité unique d’investissement dans un environnement
                  protégé et de libre-échange, avec les avantages suivants&nbsp;:
                </p>
                <ul className="list-disc space-y-2 pl-6 marker:text-ht-blue-700">
                  {ADVANTAGES.map((advantage) => (
                    <li key={advantage}>{advantage}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Related content, GOV.UK style: a top rule, a heading and plain links. */}
          <aside aria-label="Documents et liens associés" className="space-y-10 lg:col-span-4">
            <section
              id="cadre-legal"
              aria-labelledby="cadre-legal-titre"
              className="scroll-mt-4 border-t-4 border-ht-blue-700 pt-4"
            >
              <h2 id="cadre-legal-titre" className="text-xl font-bold text-ht-blue-900">
                Cadre légal
              </h2>
              <ul className="mt-4 space-y-4 text-base">
                {LEGAL_FRAMEWORK_DOCUMENTS.map((doc) => (
                  <li key={doc.href}>
                    <a href={doc.href} hrefLang={doc.lang} lang={doc.lang} className="font-bold">
                      {doc.title}
                    </a>
                    <span className="mt-0.5 block text-sm text-muted">PDF, {doc.sizeLabel}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="associe-titre" className="border-t-4 border-ht-blue-700 pt-4">
              <h2 id="associe-titre" className="text-xl font-bold text-ht-blue-900">
                Contenu associé
              </h2>
              <ul className="mt-4 space-y-3 text-base">
                {RELATED.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="font-bold">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        <section className="mt-16 border-t border-line pt-12">
          <SectionHeading id="missions" eyebrow="Ce que nous faisons" title="Nos missions" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MISSIONS.map((item) => (
              <div key={item.title} className="border-t-4 border-ht-blue-700 bg-panel p-5">
                <h3 className="text-lg font-bold text-ht-blue-900">{item.title}</h3>
                <p className="mt-2 text-base text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-12">
          <SectionHeading
            id="secteurs"
            eyebrow="Industrie, commerce et services"
            title="Secteurs d’activité"
            description="Illustrations génériques des catégories d’activités ouvertes au régime de zone franche, à titre d’exemple et non la représentation d’un site précis."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sector) => (
              <figure key={sector.image} className="border border-line bg-white">
                <div className="relative aspect-[3/2] w-full">
                  <Image src={sector.image} alt={sector.alt} fill className="object-cover" />
                </div>
                <figcaption className="border-t border-line p-4 text-base font-bold text-ht-blue-900">
                  {sector.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-12">
          <SectionHeading
            id="documents-accreditation"
            eyebrow="Procédure d’accréditation"
            title="Documents et formulaires"
            description="Formulaires, guides et pièces requises pour toute demande d’obtention du statut de zone franche."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {ACCREDITATION_DOCUMENTS.map((doc) => (
              <DocumentCard key={doc.href} document={doc} />
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-12">
          <SectionHeading
            id="ressources-investisseurs"
            eyebrow="Partenariat CFI-Invest Haïti"
            title="Ressources pour investisseurs"
            description="En partenariat avec le Centre de Facilitation des Investissements (CFI-Invest Haïti), organisme autonome de l’État haïtien, la DZF met à la disposition de ses usagers des documents stratégiques sur l’investissement en Haïti."
          />

          {INVESTMENT_DOCUMENTS.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {INVESTMENT_DOCUMENTS.map((doc) => (
                <DocumentCard key={doc.href} document={doc} />
              ))}
            </div>
          ) : (
            // GOV.UK inset text: a neutral note, not an alert.
            <p className="mt-8 max-w-measure border-l-4 border-line py-1 pl-5">
              Les premiers documents seront publiés prochainement dans le cadre de la campagne
              numérique du CFI-Invest Haïti.
            </p>
          )}

          <p className="mt-6 max-w-measure">
            Pour en savoir plus sur les opportunités d’investissement en Haïti, consultez{" "}
            <a href="https://www.investhaiti.ht">le site du CFI-Invest Haïti</a>.
          </p>
        </section>
      </Container>
    </div>
  );
}
