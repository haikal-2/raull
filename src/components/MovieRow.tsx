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
  count?: number;
};

export default function MovieRow({ title, count = 10 }: MovieRowProps) {
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <section className="mb-8 sm:mb-10">
      <h2 className="mb-2 px-4 text-lg font-semibold text-gray-100 sm:px-8 sm:text-xl lg:px-16">
        {title}
      </h2>

      <div className="scrollbar-hide flex gap-2 overflow-x-auto px-4 pb-2 sm:gap-3 sm:px-8 lg:px-16">
        {items.map((i) => (
          <div
            key={i}
            className="group relative aspect-video w-[42vw] flex-none scale-100 cursor-pointer overflow-hidden rounded-md shadow-md transition-transform duration-200 delay-0 ease-in first:ml-0 hover:z-20 hover:scale-110 hover:duration-300 hover:delay-300 hover:ease-out sm:w-[220px] md:w-[260px]"
          >
            <div
              className={`h-full w-full bg-gradient-to-br ${GRADIENTS[(i + title.length) % GRADIENTS.length]} opacity-80 transition-opacity duration-200 delay-0 group-hover:opacity-100 group-hover:duration-300 group-hover:delay-300`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
            <span className="absolute bottom-2 left-2 text-xs font-semibold text-white/90 drop-shadow sm:text-sm">
              {title} #{i + 1}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
