import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LabelHeroGL from "@/app/labels/[slug]/LabelHeroGL";
import TrackRowPreview from "@/app/music/[slug]/TrackRowPreview";
import { MONO, getTrackFacts } from "@/app/music/[slug]/track-utils";
import { getMusicData } from "@/app/hooks/useMusicQuery";
import { getYouTubeEmbedUrl } from "@/app/lib/youtubeEmbed";
import { getShopProducts } from "@/lib/shop/catalog";
import { getCanonicalUrl } from "@/lib/env";
import { LANDINGS, LANDING_LIST } from "@/lib/landings";
import { SITE_NAME } from "@/lib/site";
import { resolveStrapiImageUrl } from "@/lib/utils";

const WRAP = "mx-auto w-full max-w-[1360px] px-5 sm:px-8";
const H2 = "m-0 text-[clamp(36px,5vw,72px)] font-black uppercase leading-[0.9] tracking-[-0.05em]";
const wide = { fontStretch: "125%" } as const;
const btn = "inline-flex min-h-[56px] items-center border-2 border-[#F4F1EC] px-7 text-sm font-extrabold uppercase tracking-[0.02em]";

const money = (cents: number, currency: string) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);

export function landingMetadata(key: string): Metadata {
  const { path, seo } = LANDINGS[key];
  const url = getCanonicalUrl(path);
  const image = getCanonicalUrl("/og-image.jpg");
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: { ...seo, url, siteName: SITE_NAME, type: "website", images: [{ url: image, width: 1200, height: 630, alt: seo.title }] },
    twitter: { card: "summary_large_image", ...seo, images: [image] },
  };
}

export default async function LandingPage({ id }: { id: string }) {
  const page = LANDINGS[id];
  const [accent, accentText] = page.accent;
  const [music, products] = await Promise.all([getMusicData(), getShopProducts(page.picks.map((p) => p.slug))]);
  const picks = page.picks.map((pick) => {
    const track = music.find((t) => t.slug === pick.slug);
    if (!track) throw new Error(`Landing ${page.path}: unknown release ${pick.slug}`);
    return { ...pick, track, cover: resolveStrapiImageUrl(track.Cover), format: getTrackFacts(track).format, product: products[pick.slug] };
  });
  const url = getCanonicalUrl(page.path);
  const embed = getYouTubeEmbedUrl(page.video.src);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: page.seo.title,
        description: page.seo.description,
        inLanguage: "en",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: picks.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.track.Title, url: getCanonicalUrl(`/music/${p.slug}`) })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: getCanonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: page.nav, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="overflow-x-clip bg-[#050405] text-[#F4F1EC] [font-family:var(--font-archivo),system-ui,sans-serif]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden border-b-2 border-[#F4F1EC] bg-[#0A0506]">
        <LabelHeroGL accent={accent} intensity={0.7} />
        <div className={`${WRAP} relative z-[2] flex min-h-[560px] flex-col justify-end gap-8 pb-12 pt-16 sm:min-h-[640px]`}>
          <span className={`${MONO} self-start bg-[#F4F1EC] px-3 py-[7px] text-xs font-bold uppercase tracking-[0.1em] text-[#050405]`}>{page.kicker}</span>
          <h1 className="m-0 text-[clamp(56px,13vw,200px)] font-black uppercase leading-[0.8] tracking-[-0.055em]" style={wide}>
            {page.h1[0]} <br />{page.h1[1]}
          </h1>
          <div className="flex flex-wrap items-end justify-between gap-7">
            <p className="m-0 max-w-[640px] bg-[#050405]/75 px-5 py-4 text-lg font-semibold leading-[1.4] sm:text-xl">{page.intro}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#picks" className={`${btn} bg-[#F4F1EC] text-[#050405] hover:bg-white hover:text-[#050405]`}>Listen now</a>
              <a href="#list" className={`${btn} bg-[#050405]/60 hover:bg-[#F4F1EC] hover:text-[#050405]`}>{page.table.title}</a>
            </div>
          </div>
        </div>
      </section>

      <section id="picks" className={`${WRAP} flex scroll-mt-4 flex-col gap-8 py-20 sm:py-24`}>
        <div className="flex flex-col gap-4">
          <h2 className={H2} style={wide}>{page.picksTitle}</h2>
          <p className="m-0 max-w-[720px] text-lg text-[#A39E98]">{page.picksIntro}</p>
        </div>
        <ol className="m-0 list-none border-t-2 border-[#F4F1EC] p-0">
          {picks.map((p) => (
            <li key={p.slug} className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-5 gap-y-4 border-b border-[#2A272D] py-6 sm:grid-cols-[132px_minmax(0,1fr)_auto] sm:items-center sm:gap-x-8">
              <Link href={`/music/${p.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-square overflow-hidden border border-[#2A272D] bg-[#14121A]">
                {p.cover && <Image src={p.cover} alt="" fill sizes="132px" className="object-cover" />}
              </Link>
              <div className="flex min-w-0 flex-col gap-2">
                <h3 className="m-0 text-xl font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-2xl">
                  <Link href={`/music/${p.slug}`} className="hover:underline">{p.track.Title}</Link>
                </h3>
                <span className={`${MONO} text-xs uppercase tracking-[0.06em]`} style={{ color: accentText }}>
                  {[p.track.genre?.Genres !== "All Genres" && p.track.genre?.Genres, p.format, p.tempo, p.managed && "Licence needed for videos"].filter(Boolean).join(" · ")}
                </span>
                <p className="m-0 max-w-[680px] text-base leading-relaxed text-[#C9C4BD]">{p.why}</p>
              </div>
              <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
                {p.product?.previewUrl && <TrackRowPreview src={p.product.previewUrl} title={p.track.Title} accent={accentText} />}
                <Link href={`/music/${p.slug}`} aria-label={`Open ${p.track.Title}`} className="inline-flex min-h-[44px] items-center border border-[#F4F1EC] px-5 text-xs font-extrabold uppercase hover:bg-[#F4F1EC] hover:text-[#050405]">
                  {p.product ? `WAV ${money(p.product.priceCents, p.product.currency)}` : "Open release"}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {embed && (
        <section aria-label="Video" className={`${WRAP} pb-20 sm:pb-24`}>
          <figure className="m-0 flex flex-col gap-3">
            <div className="relative aspect-video overflow-hidden border-2 border-[#F4F1EC] bg-[#110F12]">
              <iframe className="absolute inset-0 h-full w-full" src={embed} title={page.video.title} allow="encrypted-media; picture-in-picture; web-share" allowFullScreen loading="lazy" />
            </div>
            <figcaption className={`${MONO} text-xs text-[#A39E98]`}>{page.video.caption}</figcaption>
          </figure>
        </section>
      )}

      <section id="list" className="scroll-mt-4 bg-[#F4F1EC] text-[#050405]">
        <div className={`${WRAP} flex flex-col gap-8 py-20 sm:py-24`}>
          <h2 className={H2} style={wide}>{page.table.title}</h2>
          <p className="m-0 max-w-[720px] text-lg text-[#3A363E]">{page.table.intro}</p>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={page.table.title}>
            <table className="w-full min-w-[560px] border-collapse border-t-2 border-[#050405] text-left text-base">
              <thead>
                <tr>{page.table.head.map((h) => <th key={h} scope="col" className={`${MONO} border-b-2 border-[#050405] py-3 pr-5 text-xs font-bold uppercase tracking-[0.06em]`}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {page.table.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-[#C9C4BD]">
                    {row.map((cell, i) => i === 0
                      ? <th key={i} scope="row" className="py-3.5 pr-5 font-extrabold">{cell}</th>
                      : <td key={i} className="py-3.5 pr-5 tabular-nums">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {page.table.note && <p className="m-0 max-w-[720px] text-sm text-[#3A363E]">{page.table.note}</p>}
        </div>
      </section>

      <div className={`${WRAP} flex flex-col py-12 sm:py-16`}>
        {page.sections.map((s) => (
          <section key={s.title} className="grid gap-5 border-b border-[#2A272D] py-10 last:border-b-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <h2 className="m-0 text-[clamp(26px,3vw,40px)] font-black leading-[1.05] tracking-[-0.03em] [text-wrap:balance]">{s.title}</h2>
            <div className="flex max-w-[680px] flex-col gap-4 text-[17px] leading-relaxed text-[#C9C4BD]">
              {s.body.map((t) => <p key={t} className="m-0">{t}</p>)}
              {s.links && (
                <p className="m-0 flex flex-wrap gap-x-6 gap-y-2 text-base font-bold">
                  {s.links.map(([t, href]) => <Link key={href} href={href} className="underline underline-offset-4 hover:no-underline" style={{ color: accentText }}>{t}</Link>)}
                </p>
              )}
            </div>
          </section>
        ))}
      </div>

      <section className={`${WRAP} flex flex-col gap-8 pb-20 sm:pb-24`}>
        <h2 className={H2} style={wide}>Questions</h2>
        <div className="border-t-2 border-[#F4F1EC]">
          {page.faqs.map((f) => (
            <details key={f.q} className="group border-b border-[#2A272D]">
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-extrabold sm:text-xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="m-0 max-w-[760px] pb-6 text-[17px] leading-relaxed text-[#C9C4BD]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav aria-label="More music" className="border-t-2 border-[#F4F1EC]">
        <div className={`${WRAP} flex flex-wrap items-center gap-x-10 gap-y-4 py-12 text-xl font-extrabold tracking-[-0.02em]`}>
          {LANDING_LIST.filter((l) => l.path !== page.path).map((l) => <Link key={l.path} href={l.path} className="hover:underline">{l.nav}</Link>)}
          <Link href="/labels/no-copyright-gaming-music" className="hover:underline">No Copyright Gaming Music</Link>
          <Link href="/music" className="hover:underline">Full catalog</Link>
        </div>
      </nav>
    </div>
  );
}
