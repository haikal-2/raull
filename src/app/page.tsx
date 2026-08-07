import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      <Hero />

      <main className="relative -mt-16 pb-16 sm:-mt-24 md:-mt-32">
        <MovieRow title="Trending Now" />
        <MovieRow title="Top Rated" />
        <MovieRow title="Action Movies" />
      </main>
    </div>
  );
}
