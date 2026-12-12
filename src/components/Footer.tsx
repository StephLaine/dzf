import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav";

const SERVICES = [
  { label: "Procédure d’accréditation", href: "/la-dzf#documents-accreditation" },
  { label: "Textes légaux et arrêtés", href: "/la-dzf#cadre-legal" },
  { label: "Sessions du CNZF", href: "/activites" },
  { label: "Publications", href: "/activites" },
];

const LINK_CLASSES =
  "inline-block py-1 text-white decoration-white/60 hover:text-white hover:decoration-white";

export default function Footer() {
  return (
    <footer className="mt-auto">
      <div className="bg-ht-blue-900 text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4">
              {/* Decorative: the name is written right next to it. */}
              <Image
                src="/images/coat-of-arms-haiti.svg"
                alt=""
                width={70}
                height={56}
                className="h-14 w-auto shrink-0"
              />
              <div className="border-l border-white/25 pl-4">
                <p className="text-xs font-bold tracking-[0.08em] text-white/80 uppercase">
                  République d’Haïti
                </p>
                <p className="text-lg leading-tight font-bold">Direction des Zones Franches</p>
                <p className="text-sm text-white/80">Ministère du Commerce et de l’Industrie</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-base text-white/85">
              Direction technique déconcentrée du Ministère du Commerce et de l’Industrie, créée
              par la loi du 9&nbsp;juillet 2002. La DZF assure le secrétariat technique du Conseil
              National des Zones Franches (CNZF).
            </p>
            <div className="mt-6 text-base text-white/85">
              <p>Port-au-Prince, Haïti</p>
              <p>
                <a href="mailto:info@dzf.gouv.ht" className={LINK_CLASSES}>
                  info@dzf.gouv.ht
                </a>
              </p>
            </div>
          </div>

          <div>
            <h2 className="border-b border-white/25 pb-2 text-base font-bold">Navigation</h2>
            <ul className="mt-3 space-y-1 text-base">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={LINK_CLASSES}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="border-b border-white/25 pb-2 text-base font-bold">Démarches</h2>
            <ul className="mt-3 space-y-1 text-base">
              {SERVICES.map((service) => (
                <li key={service.label}>
                  <Link href={service.href} className={LINK_CLASSES}>
                    {service.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://web.facebook.com/directionzonesfranches/timeline"
                  className={LINK_CLASSES}
                >
                  Page Facebook de la DZF
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-ht-blue-950 text-white/80">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Direction des Zones Franches — République d’Haïti</p>
          <p>Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
}
