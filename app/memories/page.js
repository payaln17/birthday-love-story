"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const memories = [
  {
    date: "25 • 12 • 2019",
    number: "01",
    title: "Our First Mumbai Ride",
    subtitle: "Two people. One scooty. One city.",
    description:
      "The first time we explored Mumbai together on a scooty. Christmas, long rides, endless conversations and one of those days that quietly became a forever memory.",
    image: "/memories/mumbai-ride.jpg",
    rotate: "-rotate-2",
  },
  {
    date: "A little secret",
    number: "02",
    title: "Only You Will Understand",
    subtitle: "Jar pappana samjl tar... ❤️",
    description:
      "There are some memories that don't need a long explanation. Just a few words are enough for two people who were there.",
    image: "/memories/secret-memory.jpg",
    rotate: "rotate-2",
    secret: true,
  },
  {
  date: "That Night",
  number: "03",
  title: "Our First Night Out",
  subtitle: "A little fear, a long drive, and a lot of love.",
  description:
    "After that unforgettable moment, you took me for our first night out. We went on a long drive, sat together by the dam, talked about everything and nothing, and simply enjoyed being together. There was a little fear in the darkness, but somehow being beside you made everything feel safe. That night became one of the most beautiful and memorable experiences of our story.",
  image: "/memories/first-night-out.jpg",
  rotate: "-rotate-2",
},
  {
    date: "One unforgettable day",
    number: "04",
    title: "Imagicaa",
    subtitle: "The day we forgot everything else.",
    description:
      "Water, laughter, crazy moments and absolutely no care about anything else. Just us enjoying every second together.",
    image: "/memories/imagica.jpg",
    rotate: "rotate-2",
  },
  {
    date: "Pune",
    number: "05",
    title: "That Night",
    subtitle: "Our second night out. And this one was a success.",
    description:
      "A beautiful night in Pune with your best friends, our family members, music, a club and memories that still make me smile.",
    image: "/memories/pune-night.jpg",
    rotate: "-rotate-2",
  },
  {
    date: "Last month",
    number: "06",
    title: "12 KM Together",
    subtitle: "Sanjay Gandhi National Park",
    description:
      "After all these years, we are still making new memories. Twelve kilometres of cycling, conversations, laughter and another beautiful day together.",
    image: "/memories/sanjay-gandhi.jpg",
    rotate: "rotate-2",
  },
];

export default function MemoriesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FFF8F3] text-[#24151A]">

      {/* =========================================
          HERO
      ========================================== */}

      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-16 sm:px-6">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('/memories/memorieshero.jpg')",
    }}
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-[#2A0D1A]/55" />

  {/* Gradient */}
  <div className="absolute inset-0 bg-gradient-to-b from-[#2A0D1A]/60 via-transparent to-[#2A0D1A]/75" />

  {/* Soft Glow */}
  <div className="pointer-events-none absolute -left-32 -top-20 h-64 w-64 rounded-full bg-[#F7D9E1]/15 blur-[90px]" />

  <div className="pointer-events-none absolute -bottom-20 -right-32 h-64 w-64 rounded-full bg-[#D8B06A]/10 blur-[90px]" />


  {/* Floating decorations */}

  <motion.span
    animate={{ y: [0, -8, 0], opacity: [0.3, 0.7, 0.3] }}
    transition={{ duration: 4, repeat: Infinity }}
    className="absolute left-[12%] top-[25%] text-lg text-[#F7D9E1]"
  >
    ♡
  </motion.span>

  <motion.span
    animate={{ y: [0, 8, 0] }}
    transition={{ duration: 4, repeat: Infinity }}
    className="absolute right-[13%] top-[28%] text-sm text-[#D8B06A]"
  >
    ✦
  </motion.span>


  {/* Content */}

  <motion.div
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="relative z-10 w-full max-w-2xl text-center"
  >

    {/* Small Glass Card */}

    <div
      className="
        
        shadow-2xl
        backdrop-blur-sm
        sm:px-8
        sm:py-10
      "
    >

      {/* Label */}

      <p className="text-[9px] uppercase tracking-[0.35em] text-[#D8B06A] sm:text-[10px]">
        Chapter Two
      </p>


      


      {/* Heading */}

      <h1
        className="
          font-serif
          text-4xl
          leading-tight
          text-[#FFF8F3]
          drop-shadow-lg
          sm:text-5xl
          md:text-6xl
        "
      >
        Our{" "}
        <span className="text-[#F7D9E1]">
          Memories
        </span>
      </h1>


      {/* Divider */}

      <div className="mx-auto my-5 flex items-center justify-center gap-3">

        <span className="h-px w-8 bg-[#D8B06A]/60 sm:w-12" />

        <span className="text-[10px] text-[#D8B06A]">
          ✦
        </span>

        <span className="h-px w-8 bg-[#D8B06A]/60 sm:w-12" />

      </div>


      {/* Description */}

      <p className="mx-auto max-w-md text-sm leading-7 text-white/80 sm:text-base">
        Some moments pass in a second.
        <br />
        Some moments stay with us forever.
      </p>


      {/* Emotional line */}

      <p className="mt-5 font-serif text-lg text-[#F7D9E1] sm:text-xl">
        These are a few of mine. ❤️
      </p>

    </div>


    {/* Scroll */}

    <motion.p
      animate={{ y: [0, 5, 0], opacity: [0.35, 0.7, 0.35] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="mt-5 text-[9px] uppercase tracking-[0.25em] text-white/50"
    >
      Scroll to relive them ↓
    </motion.p>

  </motion.div>

</section>


      {/* =========================================
          MEMORY SECTIONS
      ========================================== */}

      <section className="px-5 pb-24 sm:px-8 md:pb-32">

        <div className="mx-auto max-w-6xl space-y-28 md:space-y-40">

          {memories.map((memory, index) => (
            <motion.article
              key={memory.number}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8 }}
              className="grid items-center gap-12 md:grid-cols-2 md:gap-20"
            >

              {/* =========================
                  IMAGE
              ========================== */}

              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className={`relative mx-auto w-full max-w-lg ${memory.rotate} ${
                  index % 2 !== 0 ? "md:order-2" : ""
                }`}
              >

                {/* Decorative heart */}
                <div className="absolute -right-3 -top-5 z-20 text-3xl">
                  ❤️
                </div>

                <div className="bg-white p-3 shadow-[0_20px_60px_rgba(74,16,42,0.15)] sm:p-4">

                  <div className="aspect-[4/5] overflow-hidden bg-[#F7D9E1]">

                    <img
                      src={memory.image}
                      alt={memory.title}
                      className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    />

                  </div>

                  <p className="pt-4 text-center font-serif text-lg text-[#4A102A] sm:text-xl">
                    {memory.title}
                  </p>

                </div>
              </motion.div>


              {/* =========================
                  CONTENT
              ========================== */}

              <div
                className={`${
                  index % 2 !== 0 ? "md:order-1" : ""
                }`}
              >

                <div className="flex items-center gap-4">

                  <span className="font-serif text-4xl text-[#D8B06A] sm:text-5xl">
                    {memory.number}
                  </span>

                  <div className="h-px w-16 bg-[#D8B06A]" />

                </div>

                <p className="mt-6 text-xs uppercase tracking-[0.3em] text-[#C45A72]">
                  {memory.date}
                </p>

                <h2 className="mt-4 font-serif text-4xl leading-tight text-[#4A102A] sm:text-5xl">
                  {memory.title}
                </h2>

                <p className="mt-5 font-serif text-xl text-[#C45A72] sm:text-2xl">
                  {memory.subtitle}
                </p>

                <p className="mt-6 max-w-xl text-base leading-8 text-[#6B555B] sm:text-lg">
                  {memory.description}
                </p>

                {memory.secret && (
                  <div className="mt-8 rounded-2xl border border-[#E8C7D0] bg-[#F7D9E1]/60 p-5">

                    <p className="text-xs uppercase tracking-[0.25em] text-[#C45A72]">
                      Our secret
                    </p>

                    <p className="mt-3 font-serif text-2xl text-[#4A102A]">
                      “Jar pappana samjl tar...” ❤️
                    </p>

                    <p className="mt-2 text-sm text-[#6B555B]">
                      You know exactly which moment this is.
                    </p>

                  </div>
                )}

              </div>

            </motion.article>
          ))}

        </div>

      </section>


      {/* =========================================
    MEMORY ENDING — OUR STORY CONTINUES
========================================== */}

<section
  className="
    relative
    isolate
    overflow-hidden
    bg-[#F7E9E6]
    px-5
    py-14
    sm:px-8
    sm:py-16
    md:py-20
  "
>

  {/* Background */}

  <div
    className="absolute inset-0 -z-20 bg-cover bg-center opacity-15"
    style={{
      backgroundImage: "url('/memories/beginning-bg.png')",
    }}
  />

  <div className="absolute inset-0 -z-10 bg-[#F7E9E6]/90" />


  {/* Small glow */}

  <div className="pointer-events-none absolute -left-24 top-10 h-48 w-48 rounded-full bg-[#C45A72]/10 blur-[80px]" />

  <div className="pointer-events-none absolute -right-24 bottom-0 h-52 w-52 rounded-full bg-[#D8B06A]/10 blur-[80px]" />


  {/* Main */}

  <div className="relative mx-auto max-w-4xl">

    <div className="grid items-center gap-9 md:grid-cols-2 md:gap-12">


      {/* =========================
          LEFT CONTENT
      ========================== */}

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center md:text-left"
      >

        {/* Label */}

        <div className="mb-4 flex items-center justify-center gap-2 md:justify-start">

          <span className="h-px w-6 bg-[#C45A72]/50" />

          <p className="text-[8px] uppercase tracking-[0.3em] text-[#8E5362] sm:text-[9px]">
            Our little memories
          </p>

        </div>


        {/* Heading */}

        <h2
          className="
            font-serif
            text-4xl
            leading-tight
            text-[#4A102A]
            sm:text-5xl
          "
        >
          We've collected

          <br />

          <span className="italic text-[#C45A72]">
            so many memories.
          </span>
        </h2>


        {/* Divider */}

        <div className="my-5 flex items-center justify-center gap-2 md:justify-start">

          <span className="h-px w-8 bg-[#D8B06A]/50" />

          <span className="text-[9px] text-[#D8B06A]">
            ✦
          </span>

          <span className="h-px w-4 bg-[#D8B06A]/30" />

        </div>


        {/* Text */}

        <p className="mx-auto max-w-sm text-xs leading-6 text-[#6B555B] sm:text-sm md:mx-0">

          From that first meeting...
          <br />

          to the late-night talks,
          <br />

          crazy adventures,
          <br />

          and all the little moments in between.

        </p>


        {/* Small quote */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="
            mx-auto
            mt-6
            max-w-xs
            border-l-2
            border-[#D8B06A]/50
            pl-4
            text-left
            md:mx-0
          "
        >

          <p className="font-serif text-base italic leading-6 text-[#4A102A]">
            "I still want a million more memories with you."
          </p>

          <p className="mt-2 text-[8px] uppercase tracking-[0.25em] text-[#C45A72]">
            Always you ❤️
          </p>

        </motion.div>

      </motion.div>


      {/* =========================
          RIGHT PHOTO
      ========================== */}

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto w-full max-w-[280px]"
      >

        {/* Photo */}

        <div
          className="
            rotate-[2deg]
            bg-[#FFFDF9]
            p-2
            pb-7
            shadow-[0_15px_35px_rgba(74,16,42,0.12)]
            transition-transform
            duration-500
            hover:rotate-0
          "
        >

          <img
            src="/memories/beginning-bg.png"
            alt="Our memory"
            className="
              h-[280px]
              w-full
              object-cover
              sm:h-[320px]
            "
          />

          <p className="mt-2 text-center font-serif text-xs italic text-[#6B555B]">
            little moments ♡
          </p>

        </div>


        {/* Small date tag */}

        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="
            absolute
            -bottom-3
            -left-3
            rotate-[-5deg]
            bg-[#4A102A]
            px-3
            py-2
            shadow-lg
          "
        >

          <p className="text-[7px] uppercase tracking-[0.2em] text-[#D8B06A]">
            since
          </p>

          <p className="font-serif text-sm text-white">
            2019 ❤️
          </p>

        </motion.div>

      </motion.div>

    </div>


    {/* =========================
        BOTTOM
    ========================== */}

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 }}
      className="mt-10 text-center"
    >

      <p className="mb-3 font-serif text-sm italic text-[#6B555B]">
        But our story doesn't end here...
      </p>

      <Link
        href="/dreams"
        className="
          group
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-[#4A102A]
          px-5
          py-2.5
          text-[11px]
          text-white
          shadow-md
          transition
          duration-300
          hover:-translate-y-0.5
        "
      >

        See The Life We Dreamed Of

        <span className="transition-transform group-hover:translate-x-1">
          →
        </span>

      </Link>

    </motion.div>

  </div>

</section>

    </main>
  );
}