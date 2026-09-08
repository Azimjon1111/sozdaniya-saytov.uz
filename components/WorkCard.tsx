import Image from "next/image";
import type { Work } from "@/content/portfolio";

export function WorkCard({ work, priority = false }: { work: Work; priority?: boolean }) {
  const Wrapper = work.url ? "a" : "div";

  return (
    <Wrapper
      {...(work.url ? { href: work.url, target: "_blank", rel: "noopener noreferrer" } : {})}
      data-reveal
      className="lift group block overflow-hidden rounded-[28px] border border-line bg-white"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-50">
        <Image
          src={work.image}
          alt={`${work.title} — сайт, разработанный командой Innosoft Systems`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
          priority={priority}
          className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[11.5px] font-semibold text-brand-800 backdrop-blur">
          {work.category}
        </span>
        {work.url && (
          <span className="absolute right-4 top-4 grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-brand-800 text-white opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M3 11L11 3M11 3H4.5M11 3v6.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="display text-xl text-ink">{work.title}</h3>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{work.summary}</p>
        <p className="mt-4 border-t border-line pt-4 text-[13.5px] leading-relaxed text-brand-800">
          {work.result}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {work.tags.map((t) => (
            <span key={t} className="rounded-md bg-brand-50 px-2 py-1 text-[11.5px] font-medium text-brand-700">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Wrapper>
  );
}
