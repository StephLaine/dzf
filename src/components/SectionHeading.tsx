export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div>
      {eyebrow && <p className="text-base text-muted sm:text-lg">{eyebrow}</p>}
      <h2
        id={id}
        className="mt-1 max-w-3xl scroll-mt-4 text-2xl leading-tight font-bold text-ht-blue-900 sm:text-3xl"
      >
        {title}
      </h2>
      {description && <p className="mt-4 max-w-measure text-lg text-muted">{description}</p>}
    </div>
  );
}
