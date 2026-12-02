import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { T, useTranslation } from "@/components/language-provider";
import { pickLang, VIDEOS, type Video, type VideoLang } from "@/lib/videos";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Comprendre en vidéo | projets.re" },
      { name: "description", content: "Toutes les vidéos qui expliquent projets.re : présentation, territoire, manifeste et gouvernance." },
      { property: "og:title", content: "Comprendre projets.re en vidéo" },
      { property: "og:url", content: "/videos" },
    ],
    links: [{ rel: "canonical", href: "/videos" }],
  }),
  component: VideosPage,
});

const LABELS: Record<VideoLang, string> = { fr: "FR", en: "EN", it: "IT", es: "ES" };

function VideoCard({ video }: { video: Video }) {
  const { locale } = useTranslation();
  const [lang, setLang] = useState<VideoLang | null>(null);
  const current = lang ?? pickLang(video, locale);
  const src = video.sources[current];
  return (
    <article id={video.id} className="overflow-hidden rounded-2xl border border-border bg-card">
      <video key={src} controls preload="metadata" className="aspect-video w-full bg-basalt" src={src} />
      <div className="p-6">
        <h2 className="font-display text-2xl"><T>{video.title}</T></h2>
        <p className="mt-2 text-sm text-muted-foreground"><T>{video.text}</T></p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Langue">
          {(Object.keys(video.sources) as VideoLang[]).map((l) => (
            <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={l === current}
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${l === current ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>
              {LABELS[l]}
            </button>
          ))}
          {src && <a href={src} download className="ml-auto text-xs text-primary underline"><T>{"Télécharger"}</T></a>}
        </div>
      </div>
    </article>
  );
}

function VideosPage() {
  useTranslation();
  return (
    <div className="bg-background text-foreground">
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary"><T>{"Comprendre"}</T></p>
          <h1 className="mt-4 font-display text-5xl leading-tight md:text-6xl"><T>{"Comprendre en vidéo"}</T></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"><T>{"Toutes les vidéos qui racontent projets.re, à regarder et partager dans votre langue."}</T></p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-2">
        {VIDEOS.map((v) => <VideoCard key={v.id} video={v} />)}
      </section>
    </div>
  );
}
