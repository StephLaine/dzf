import Link from "next/link";
import Tag from "./Tag";

// `href` is optional: items without a page to open are shown as plain
// titles rather than as links that lead nowhere useful.
export default function NewsItem({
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
    <article className="border-b border-line py-5 first:pt-0 last:border-b-0 last:pb-0">
      {(date || tag) && (
        <div className="flex flex-wrap items-center gap-3">
          {date && <p className="text-sm text-muted">{date}</p>}
          {tag && <Tag>{tag}</Tag>}
        </div>
      )}
      <h3 className="mt-2 text-lg leading-snug font-bold text-ht-blue-900">
        {href ? <Link href={href}>{title}</Link> : title}
      </h3>
    </article>
  );
}
