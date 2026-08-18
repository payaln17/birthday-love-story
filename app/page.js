import Link from "next/link";
export default function Home() {
  return (
    <main
      className="
        min-h-screen
        bg-cover
        bg-center
        bg-no-repeat
        relative
        flex
        items-center
        justify-center
      "
      style={{
        backgroundImage: "url('/homebg.jpg')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6">

        <p className="text-[#D8B06A] text-sm md:text-base tracking-[0.4em] uppercase mb-6">
          A little surprise
        </p>

        <h1 className="font-serif text-5xl md:text-7xl mb-6">
          Hey You... ❤️
        </h1>

        <p className="text-[#F7D9E1] text-lg md:text-xl mb-10">
          I made something special for you.
        </p>

        <Link
  href="/story"
  className="
    inline-block
    px-8 py-4
    rounded-full
    bg-[#D8B06A]
    text-[#4A102A]
    font-semibold
    hover:scale-105
    transition-all
    duration-300
    shadow-xl
  "
>
  Begin Our Story →
</Link>

      </div>
    </main>
  );
}