import Link from "next/link";
import { CAST, STORY, STORY_BOOK_HREF, storyImage, type StoryLine } from "@/lib/story-scenes";

const BOOK = "Shy Girl, Center Stage";

/** The chapter's scene from the book, above the reading. */
export function StoryBanner({ chapterId }: { chapterId: string }) {
  const s = STORY[chapterId];
  if (!s) return null;
  return (
    <figure className="relative mb-6 overflow-hidden rounded-2xl border border-[#EAE4F7] shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={storyImage(chapterId)} alt={s.caption} className="h-44 w-full object-cover object-[center_30%] sm:h-64" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0A1F]/85 via-[#0E0A1F]/40 to-transparent px-4 pb-3 pt-10">
        <figcaption className="text-sm font-semibold text-white">{s.caption}</figcaption>
        <p className="mt-0.5 text-[11px] text-white/70">
          🎤 {BOOK} · Chapter {s.bookChapter}
        </p>
      </div>
    </figure>
  );
}

function Avatar({ who }: { who: StoryLine["who"] }) {
  const c = CAST[who];
  if (c.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={c.image} alt={c.name} className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-white" />;
  }
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAE4F7] text-xs font-bold text-[#7C5CFF] ring-2 ring-white">
      {c.name.charAt(0)}
    </span>
  );
}

/** Lines from the book's scene, with what to notice for this chapter. */
export function StoryDialogue({ chapterId }: { chapterId: string }) {
  const s = STORY[chapterId];
  if (!s) return null;
  return (
    <section className="mt-6 rounded-2xl border border-[#FF3D8B]/25 bg-gradient-to-br from-[#FFF1F7] to-[#F4EEFF] p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-[#FF3D8B]">From the story</p>
      <h2 className="mt-0.5 text-sm font-semibold text-[#140F2D]">
        {BOOK}, Ch.{s.bookChapter} · {s.bookTitle}
      </h2>
      <ul className="mt-4 space-y-3">
        {s.lines.map((l, i) => (
          <li key={i} className="flex gap-3">
            <Avatar who={l.who} />
            <div className="min-w-0 rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 shadow-sm">
              <p className="text-[11px] font-semibold text-[#7C5CFF]">{CAST[l.who].name}</p>
              <p lang="ko" className="text-[15px] leading-relaxed text-[#140F2D]">
                {l.ko}
              </p>
              <p className="text-xs leading-relaxed text-[#5A5475]">{l.en}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 rounded-xl bg-white/70 px-4 py-3 text-sm leading-relaxed text-[#2C2548]">
        <span className="font-semibold text-[#FF3D8B]">Notice: </span>
        {s.notice}
      </p>
      <Link href={STORY_BOOK_HREF} className="mt-3 inline-block text-xs font-semibold text-[#7C5CFF] hover:underline">
        Read Hye-mi&apos;s story →
      </Link>
    </section>
  );
}
