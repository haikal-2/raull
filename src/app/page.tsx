import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import Navbar from "@/components/Navbar";
import { tmdbRequests } from "@/lib/tmdb";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      <Hero />

      <main className="relative -mt-16 pb-16 sm:-mt-24 md:-mt-32">
        <MovieRow title="Netflix Originals" fetchUrl={tmdbRequests.fetchNetflixOriginals} />
        <MovieRow title="Trending Now" fetchUrl={tmdbRequests.fetchTrending} />
        <MovieRow title="Top Rated" fetchUrl={tmdbRequests.fetchTopRated} />
      </main>
    </div>
  );
}
