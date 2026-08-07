"use client";

import { useEffect, useState } from "react";
import { Info, Play } from "lucide-react";
import { useMovies } from "@/hooks/useMovies";
import { getMovieDisplayTitle, getTmdbImageUrl, tmdbRequests, type TmdbMovie } from "@/lib/tmdb";

const FALLBACK_TITLE = "Shadows of the Horizon";
const FALLBACK_DESCRIPTION =
  "When a covert team uncovers a conspiracy that threatens the world's fragile peace, one detective must decide how far she's willing to go to expose the truth before it's buried forever.";

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

export default function Hero() {
  const { movies } = useMovies(tmdbRequests.fetchNetflixOriginals);
  const [featured, setFeatured] = useState<TmdbMovie | null>(null);

  // Pick a random title once per fetched batch (an effect, not useMemo,
  // since Math.random is impure and must not run during render).
  useEffect(() => {
    function pickFeatured() {
      if (movies.length === 0) {
        setFeatured(null);
        return;
      }
      setFeatured(movies[Math.floor(Math.random() * movies.length)]);
    }

    pickFeatured();
  }, [movies]);

  const title = featured ? getMovieDisplayTitle(featured) : FALLBACK_TITLE;
  const description = featured?.overview
    ? truncate(featured.overview, 220)
    : FALLBACK_DESCRIPTION;
  const backdropUrl = featured ? getTmdbImageUrl(featured.backdrop_path, "original") : null;

  return (
    <section className="relative h-[56vw] max-h-[85vh] min-h-[500px] w-full overflow-hidden text-white">
      {backdropUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={backdropUrl}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      ) : (
        <>
          {/* Backdrop placeholder — bright, poster-like gradient so the transparent navbar reads clearly against it */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#f5a623_0%,_#e0563f_28%,_#7a2a5e_55%,_#2a1b3d_75%,_#141414_100%)]" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.05%22/></svg>')] opacity-40" />
        </>
      )}

      {/* Gradient overlays for text legibility and blending into content below */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/10" />

      <div className="relative flex h-full flex-col justify-end gap-4 px-4 pb-24 sm:px-8 sm:pb-32 md:gap-6 md:pb-40 lg:px-16">
        <h1
          key={title}
          className="max-w-2xl animate-fade-in text-4xl font-extrabold leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {title}
        </h1>

        <p
          key={description}
          className="max-w-xl animate-fade-in text-sm text-gray-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] sm:text-base md:max-w-lg md:text-lg"
          style={{ animationDelay: "0.1s" }}
        >
          {description}
        </p>

        <div
          className="flex animate-fade-in items-center gap-3 pt-2 sm:gap-4"
          style={{ animationDelay: "0.2s" }}
        >
          <button className="flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-white/80 sm:px-7 sm:py-3 sm:text-base">
            <Play className="h-5 w-5 fill-black sm:h-6 sm:w-6" />
            Play
          </button>

          <button className="flex items-center gap-2 rounded-md bg-gray-500/40 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-gray-500/25 sm:px-7 sm:py-3 sm:text-base">
            <Info className="h-5 w-5 sm:h-6 sm:w-6" />
            More Info
          </button>
        </div>
      </div>
    </section>
  );
}
