import Link from "next/link";

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: { name: string; url: string }[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Хлебные крошки" className="mb-7">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.url} className="flex items-center gap-2">
              {last ? (
                <span className={light ? "text-brand-200" : "text-muted"}>{item.name}</span>
              ) : (
                <>
                  <Link
                    href={item.url}
                    className={`underline-grow transition-colors ${
                      light ? "text-brand-100 hover:text-white" : "text-brand-700 hover:text-brand-800"
                    }`}
                  >
                    {item.name}
                  </Link>
                  <span className={light ? "text-brand-400" : "text-line"}>/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
