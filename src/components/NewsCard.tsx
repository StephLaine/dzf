import Link from "next/link";
import Tag from "./Tag";

// `href` is optional: a card without a destination is not presented as a link.
export default function NewsCard({
  title,
  href,
  tag,
  date,
}: {
  title: string;
  href?: string;
  tag?: string;
  date?: string;
}) {
  return (
    <article className="flex h-full flex-col border border-line border-t-4 border-t-ht-blue-700 bg-white p-5">
      {(date || tag) && (
        <div className="flex flex-wrap items-center gap-3">
          {date && <p className="text-sm text-muted">{date}</p>}
          {tag && <Tag>{tag}</Tag>}
        </div>
      )}
      <h3 className="mt-3 text-lg leading-snug font-bold text-ht-blue-900">
        {href ? <Link href={href}>{title}</Link> : title}
      </h3>
    </article>
  );
}
