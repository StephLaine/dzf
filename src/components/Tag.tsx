export default function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center bg-ht-blue-100 px-2 py-0.5 text-sm font-bold text-ht-blue-900">
      {children}
    </span>
  );
}
