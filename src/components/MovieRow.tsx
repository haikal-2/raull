"use client";

import { useMovies } from "@/hooks/useMovies";
import { getMovieDisplayTitle, getTmdbImageUrl, type TmdbMovie } from "@/lib/tmdb";

const GRADIENTS = [
  "from-rose-500 to-orange-400",
  "from-indigo-500 to-sky-400",
  "from-emerald-500 to-lime-400",
  "from-fuchsia-500 to-pink-400",
  "from-amber-500 to-yellow-400",
  "from-cyan-500 to-blue-400",
  "from-violet-500 to-purple-400",
  "from-red-500 to-rose-400",
];

type MovieRowProps = {
  title: string;
  fetchUrl: string;
  /** Number of placeholder cards to render while loading or if TMDB data is unavailable. */
  placeholderCount?: number;
};

export default function MovieRow({ title, fetchUrl, placeholderCount = 10 }: MovieRowProps) {
  const { movies } = useMovies(fetchUrl);

  const hasMovies = movies.length > 0;
  const cards: (TmdbMovie | null)[] = hasMovies
    ? movies
    : Array.from({ length: placeholderCount }, () => null);

  return (
    <section className="mb-8 sm:mb-10">
      <h2 className="mb-2 px-4 text-lg font-semibold text-gray-100 sm:px-8 sm:text-xl lg:px-16">
        {title}
      </h2>

      <div className="scrollbar-hide flex gap-2 overflow-x-auto px-4 pb-2 sm:gap-3 sm:px-8 lg:px-16">
        {cards.map((movie, i) => {
          const imageUrl = movie ? getTmdbImageUrl(movie.backdrop_path, "w780") : null;
          const label = movie ? getMovieDisplayTitle(movie) : `${title} #${i + 1}`;

          return (
            <div
              key={movie?.id ?? i}
              className="group relative aspect-video w-[42vw] flex-none scale-100 cursor-pointer overflow-hidden rounded-md bg-zinc-800 shadow-md transition-transform duration-200 delay-0 ease-in first:ml-0 hover:z-20 hover:scale-110 hover:duration-300 hover:delay-300 hover:ease-out sm:w-[220px] md:w-[260px]"
            >
              {imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt={label}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-opacity duration-200 delay-0 group-hover:opacity-100 group-hover:duration-300 group-hover:delay-300"
                />
              ) : (
                <div
                  className={`h-full w-full bg-gradient-to-br ${GRADIENTS[(i + title.length) % GRADIENTS.length]} opacity-80 transition-opacity duration-200 delay-0 group-hover:opacity-100 group-hover:duration-300 group-hover:delay-300`}
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
              <span className="absolute bottom-2 left-2 line-clamp-1 text-xs font-semibold text-white/90 drop-shadow sm:text-sm">
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
