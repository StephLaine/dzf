import Container from "./Container";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="bg-ht-blue-800">
      <Container className="py-10 sm:py-14">
        {/* Caption above the title, GOV.UK style: sentence case, quieter colour. */}
        {eyebrow && <p className="text-base text-ht-blue-200 sm:text-lg">{eyebrow}</p>}
        <h1 className="mt-1 text-3xl leading-tight font-bold text-white sm:text-4xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-measure text-lg text-ht-blue-100 sm:text-xl">{description}</p>
        )}
      </Container>
    </div>
  );
}
