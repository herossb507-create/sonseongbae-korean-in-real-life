import { KOHAMI, kohamiImage } from "@/lib/kohami";

/** Kohami's scene for the chapter, above the reading. */
export function KohamiBanner({ chapterId }: { chapterId: string }) {
  if (!KOHAMI[chapterId]) return null;
  return (
    <figure className="relative mb-6 overflow-hidden rounded-2xl border border-[#EAE4F7] shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={kohamiImage(chapterId)} alt="Kohami the hamster teacher" className="h-40 w-full object-cover sm:h-56" />
      <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#140F2D] shadow-sm backdrop-blur">
        🐹 Kohami · your guide for this chapter
      </figcaption>
    </figure>
  );
}

/** The chapter's tip from the book, shown after the reading. */
export function KohamiTip({ chapterId }: { chapterId: string }) {
  const k = KOHAMI[chapterId];
  if (!k) return null;
  return (
    <aside className="mt-6 flex gap-4 rounded-2xl border border-[#F4A261]/40 bg-gradient-to-br from-[#FFF8EF] to-[#FFF1F6] p-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={kohamiImage(chapterId)} alt="" aria-hidden className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-white" />
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-[#E58A3C]">Kohami&apos;s Tip</p>
        <p className="mt-1 text-sm leading-relaxed text-[#2C2548]">{k.tip}</p>
      </div>
    </aside>
  );
}

/** Kohami's closing words of encouragement. */
export function KohamiNote({ chapterId }: { chapterId: string }) {
  const k = KOHAMI[chapterId];
  if (!k) return null;
  return (
    <div className="stage-bg relative mt-6 overflow-hidden rounded-2xl p-5 text-white">
      <div className="flex items-start gap-4">
        <span className="text-3xl" aria-hidden>
          🐹
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#22D3EE]">A note from Kohami</p>
          <p className="mt-1 text-sm leading-relaxed text-white/90">{k.note}</p>
          <p className="mt-2 text-[11px] text-white/45">From Korean in Real Life, {k.source}</p>
        </div>
      </div>
    </div>
  );
}
