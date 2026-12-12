import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Galerie photo des zones franches et des sessions de la Direction des Zones Franches.",
};

// `alt` describes the picture; `caption` says what it is. `position` keeps
// faces in frame when a portrait is shown in a landscape tile.
const PHOTOS = [
  {
    src: "/images/codevi.jpg",
    caption: "Zone franche de CODEVI, Ouanaminthe",
    alt: "Vue aérienne des bâtiments industriels de la zone franche CODEVI",
  },
  {
    src: "/images/s-ordinaire.JPG",
    caption: "Session ordinaire du CNZF",
    alt: "Membres du Conseil réunis autour de la table de séance",
  },
  {
    src: "/images/DZF-APN.jpg",
    caption: "Session extraordinaire du CNZF",
    alt: "Photo de groupe des participants debout autour de la table du Conseil",
  },
  {
    src: "/images/photo-ministre.jpg",
    caption: "Le Ministre du Commerce et de l’Industrie",
    alt: "Portrait officiel du Ministre, debout à côté du drapeau haïtien",
    position: "object-[50%_20%]",
  },
  {
    src: "/images/DG_DZF-3.jpg",
    caption: "Le Directeur Général de la DZF",
    alt: "Le Directeur Général s’exprimant devant des micros de presse",
    position: "object-[50%_20%]",
  },
];

export default function GaleriePage() {
  return (
    <div>
      <PageHero
        eyebrow="Médias"
        title="Galerie"
        description="Quelques images prises sur des sites de zones franches en Haïti et lors des sessions institutionnelles."
      />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((photo) => (
            <figure key={photo.src} className="border border-line bg-white">
              <div className="relative aspect-[3/2] w-full bg-panel">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className={`object-cover ${photo.position ?? ""}`}
                />
              </div>
              <figcaption className="border-t border-line p-4 text-base font-bold text-ht-blue-900">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-base text-muted">Photos&nbsp;: archives de la DZF.</p>
      </Container>
    </div>
  );
}
