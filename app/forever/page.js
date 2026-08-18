"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ForeverPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FBF6F2] text-[#2A0D1A]">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative min-h-[82vh] overflow-hidden px-5 py-16 sm:px-8">

        {/* Background */}

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/dreams/hero.jpg')",
          }}
        />

        {/* Soft overlay */}

        <div className="absolute inset-0 bg-[#2A0D1A]/55" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#2A0D1A]/75" />

        {/* Small decorations */}

        <span className="absolute left-[12%] top-[20%] text-sm text-[#F7D9E1]/70">
          ♡
        </span>

        <span className="absolute right-[14%] top-[28%] text-xs text-[#D8B06A]">
          ✦
        </span>

        <span className="absolute bottom-[20%] left-[18%] text-xs text-[#D8B06A]/60">
          ✦
        </span>


        {/* Hero content */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            relative
            z-10
            mx-auto
            flex
            min-h-[70vh]
            max-w-3xl
            items-center
            justify-center
            text-center
            text-white
          "
        >

          <div>

            <p className="text-[9px] uppercase tracking-[0.45em] text-[#D8B06A] sm:text-[10px]">
              And now...
            </p>

            <motion.div
              animate={{
                y: [0, -5, 0],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
              }}
              className="my-5 text-xl text-[#F7D9E1]"
            >
              ♡
            </motion.div>

            <h1 className="font-serif text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              Our{" "}
              <span className="italic text-[#F7D9E1]">
                Forever
              </span>
            </h1>

            <div className="mx-auto my-6 h-px w-10 bg-[#D8B06A]/70" />

            <p className="mx-auto max-w-md text-xs leading-6 text-white/80 sm:text-sm sm:leading-7">
              Maybe forever isn't a destination.
              <br />
              Maybe it's simply choosing each other,
              <br />
              again and again.
            </p>

          </div>

        </motion.div>

      </section>


      {/* =====================================================
          INTRO
      ====================================================== */}

      <section className="px-5 py-20 sm:px-8 md:py-24">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-xl text-center"
        >

          <p className="text-[9px] uppercase tracking-[0.4em] text-[#C45A72]">
            Since 14 June 2019
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight text-[#4A102A] sm:text-4xl">
            Look how far
            <br />
            we've come.
          </h2>

          <div className="mx-auto my-6 h-px w-8 bg-[#D8B06A]" />

          <p className="text-sm leading-7 text-[#6B555B]">
            Two people who met on a road in Bhandup,
            <br className="hidden sm:block" />
            with no idea how much their lives were about to change.
          </p>

        </motion.div>

      </section>


      {/* =====================================================
          MEMORY COLLAGE
      ====================================================== */}

      <section className="px-5 pb-24 sm:px-8">

        <div className="mx-auto max-w-5xl">

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">

            {/* Photo */}

            <motion.div
              initial={{ opacity: 0, x: -30, rotate: -2 }}
              whileInView={{ opacity: 1, x: 0, rotate: -2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mx-auto w-full max-w-sm"
            >

              <div className="bg-white p-3 pb-7 shadow-[0_15px_45px_rgba(42,13,26,0.12)]">

                <div
                  className="aspect-[4/5] bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/memories/couple.jpg')",
                  }}
                />

                <p className="mt-4 text-center font-serif text-sm italic text-[#6B555B]">
                  somewhere along the way...
                </p>

              </div>

            </motion.div>


            {/* Text */}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-sm"
            >

              <p className="text-[9px] uppercase tracking-[0.35em] text-[#D8B06A]">
                Chapter One
              </p>

              <h3 className="mt-4 font-serif text-3xl leading-tight text-[#4A102A]">
                Where it
                <br />
                all began.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#6B555B]">
                First messages.
                <br />
                First calls.
                <br />
                First meeting.
                <br />
                And somehow...
                <br />
                it became everything.
              </p>

              <div className="mt-6 text-lg text-[#C45A72]">
                ♡
              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          TIMELINE — PINTEREST STYLE
      ====================================================== */}

      <section className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24">

  {/* =====================================================
      BACKGROUND IMAGE
  ====================================================== */}

  <div
    className="
      absolute
      inset-0
      z-0
      bg-cover
      bg-center
      bg-no-repeat
    "
    style={{
      backgroundImage: "url('/dreams/lastpg.jpg')",
    }}
  />

  {/* =====================================================
      SOFT OVERLAY
  ====================================================== */}

  <div
    className="
      absolute
      inset-0
      z-0
     
      
    "
  />

  {/* Extra soft gradient for readability */}

  <div
    className="
      absolute
      inset-0
      z-0
      
    "
  />

  {/* =====================================================
      DECORATIVE GLOW
  ====================================================== */}

  <div
    className="
      pointer-events-none
      absolute
      -left-32
      top-20
      z-0
      h-72
      w-72
      rounded-full
      bg-[#C45A72]/15
      blur-[100px]
    "
  />

  <div
    className="
      pointer-events-none
      absolute
      -right-32
      bottom-10
      z-0
      h-72
      w-72
      rounded-full
      bg-[#D8B06A]/15
      blur-[100px]
    "
  />

  {/* =====================================================
      CONTENT
  ====================================================== */}

  <div className="relative z-10 mx-auto max-w-4xl">

    {/* Section Heading */}

    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-14 text-center"
    >

      <p className="
        text-[9px]
        uppercase
        tracking-[0.4em]
        text-[#C45A72]
        sm:text-[10px]
      ">
        Little pieces of us
      </p>

      <h2 className="
        mt-4
        font-serif
        text-3xl
        text-[#4A102A]
        sm:text-4xl
        md:text-5xl
      ">
        A few chapters.
      </h2>

      <div className="mx-auto mt-5 flex items-center justify-center gap-3">

        <span className="h-px w-8 bg-[#D8B06A]/60" />

        <span className="text-xs text-[#D8B06A]">
          ✦
        </span>

        <span className="h-px w-8 bg-[#D8B06A]/60" />

      </div>

    </motion.div>


    {/* =====================================================
        PINTEREST STYLE CARDS
    ====================================================== */}

    <div className="
      grid
      gap-7
      sm:grid-cols-3
      sm:items-start
    ">


      {/* =================================================
          CARD 1
      ================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
          rotate: -3,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          rotate: -3,
        }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        whileHover={{
          y: -8,
          rotate: -1,
        }}
        className="
          group
          relative
          bg-[#FFFDFB]/95
          p-5
          shadow-[0_15px_40px_rgba(74,16,42,0.12)]
          transition-all
          duration-500
          sm:p-6
        "
      >

        {/* tiny pin */}

        <div className="
          absolute
          left-1/2
          top-[-5px]
          h-3
          w-3
          -translate-x-1/2
          rounded-full
          bg-[#C45A72]/70
          shadow-sm
        " />

        <p className="
          text-[9px]
          uppercase
          tracking-[0.3em]
          text-[#D8B06A]
        ">
          2019
        </p>

        <h3 className="
          mt-4
          font-serif
          text-2xl
          leading-tight
          text-[#4A102A]
        ">
          The beginning
        </h3>

        <p className="
          mt-4
          text-xs
          leading-6
          text-[#6B555B]
        ">
          The year two strangers slowly became two people
          who couldn't imagine not talking to each other.
        </p>

        <div className="
          mt-6
          text-lg
          text-[#C45A72]
        ">
          ♡
        </div>

        <p className="
          mt-3
          font-serif
          text-[10px]
          italic
          text-[#8B7077]
        ">
          where everything began...
        </p>

      </motion.div>


      {/* =================================================
          CARD 2
      ================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.7,
          delay: 0.12,
        }}
        whileHover={{
          y: -8,
        }}
        className="
          group
          relative
          mt-2
          bg-[#FFFDFB]/95
          p-5
          shadow-[0_15px_40px_rgba(74,16,42,0.12)]
          transition-all
          duration-500
          sm:mt-5
          sm:p-6
        "
      >

        {/* tiny pin */}

        <div className="
          absolute
          left-1/2
          top-[-5px]
          h-3
          w-3
          -translate-x-1/2
          rounded-full
          bg-[#D8B06A]/80
          shadow-sm
        " />

        <p className="
          text-[9px]
          uppercase
          tracking-[0.3em]
          text-[#D8B06A]
        ">
          Since then
        </p>

        <h3 className="
          mt-4
          font-serif
          text-2xl
          leading-tight
          text-[#4A102A]
        ">
          We kept choosing us.
        </h3>

        <p className="
          mt-4
          text-xs
          leading-6
          text-[#6B555B]
        ">
          Beautiful days, difficult days, adventures,
          arguments, laughter and everything between them.
        </p>

        <div className="
          mt-6
          text-lg
          text-[#C45A72]
        ">
          ♡
        </div>

        <p className="
          mt-3
          font-serif
          text-[10px]
          italic
          text-[#8B7077]
        ">
          through every version of us...
        </p>

      </motion.div>


      {/* =================================================
          CARD 3
      ================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
          rotate: 3,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          rotate: 3,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.7,
          delay: 0.24,
        }}
        whileHover={{
          y: -8,
          rotate: 1,
        }}
        className="
          group
          relative
          bg-[#FFFDFB]/95
          p-5
          shadow-[0_15px_40px_rgba(74,16,42,0.12)]
          transition-all
          duration-500
          sm:p-6
        "
      >

        {/* tiny pin */}

        <div className="
          absolute
          left-1/2
          top-[-5px]
          h-3
          w-3
          -translate-x-1/2
          rounded-full
          bg-[#C45A72]/70
          shadow-sm
        " />

        <p className="
          text-[9px]
          uppercase
          tracking-[0.3em]
          text-[#D8B06A]
        ">
          Today
        </p>

        <h3 className="
          mt-4
          font-serif
          text-2xl
          leading-tight
          text-[#4A102A]
        ">
          Still you.
        </h3>

        <p className="
          mt-4
          text-xs
          leading-6
          text-[#6B555B]
        ">
          And after everything, you're still the person
          I want beside me.
        </p>

        <div className="
          mt-6
          text-lg
          text-[#C45A72]
        ">
          ♡
        </div>

        <p className="
          mt-3
          font-serif
          text-[10px]
          italic
          text-[#8B7077]
        ">
          and I'd choose you again...
        </p>

      </motion.div>

    </div>


    {/* =====================================================
        SMALL BOTTOM NOTE
    ====================================================== */}

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
      className="
        mt-14
        text-center
        font-serif
        text-sm
        italic
        text-[#6B555B]
      "
    >
      Some memories are too beautiful to fit into words. ♡
    </motion.p>

  </div>

</section>

      {/* =====================================================
          LETTER
      ====================================================== */}

      <section className="px-5 py-24 sm:px-8 md:py-28">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl"
        >

          <div className="relative bg-[#FFFDFB] px-7 py-10 shadow-[0_15px_50px_rgba(42,13,26,0.08)] sm:px-12 sm:py-12">

            {/* Tape */}

            <div className="absolute -top-3 left-1/2 h-7 w-20 -translate-x-1/2 rotate-[-2deg] bg-[#D8B06A]/25" />

            <p className="text-center text-[9px] uppercase tracking-[0.4em] text-[#C45A72]">
              A little letter for you
            </p>

            <div className="mx-auto my-7 h-px w-8 bg-[#D8B06A]" />

            <h2 className="text-center font-serif text-2xl italic leading-relaxed text-[#4A102A] sm:text-3xl">
              To the boy who became
              <br />
              my favourite person...
            </h2>

            <p className="mt-8 text-center text-sm leading-8 text-[#6B555B]">

              I want you to know that I believe in you.
              <br />
              I believe in your dreams.
              <br />
              I believe in the person you are
              and the person you're becoming.

              <br />
              <br />

              I hope life gives you every happiness
              you've ever wished for.

              <br />
              <br />

              And wherever life takes us,
              I want you to know one thing...

            </p>

            <p className="mt-8 text-center font-serif text-2xl italic text-[#C45A72]">
              I'll be there. ❤️
            </p>

          </div>

        </motion.div>

      </section>


      {/* =====================================================
          FINAL — SMALL & EMOTIONAL
      ====================================================== */}

      <section className="relative isolate min-h-[520px] overflow-hidden text-white">

  {/* =====================================================
      BACKGROUND IMAGE
  ====================================================== */}

  <div
    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('/dreams/last.jpg')",
    }}
  />

  {/* =====================================================
      DARK OVERLAY
  ====================================================== */}

  <div className="absolute inset-0 z-10 bg-[#2A0D1A]/55" />

  {/* =====================================================
      GRADIENT
  ====================================================== */}

  <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#2A0D1A]/40 via-transparent to-[#2A0D1A]/80" />

  {/* =====================================================
      SOFT PINK GLOW
  ====================================================== */}

  <div
    className="
      pointer-events-none
      absolute
      left-1/2
      top-1/2
      z-10
      h-72
      w-72
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      bg-[#C45A72]/20
      blur-[100px]
    "
  />

  {/* =====================================================
      DECORATIONS
  ====================================================== */}

  <motion.span
    animate={{
      y: [0, -7, 0],
      opacity: [0.3, 0.8, 0.3],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
    }}
    className="absolute left-[10%] top-[22%] z-20 text-sm text-[#F7D9E1]"
  >
    ♡
  </motion.span>

  <motion.span
    animate={{
      y: [0, 7, 0],
      opacity: [0.3, 0.8, 0.3],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
    }}
    className="absolute right-[11%] bottom-[25%] z-20 text-xs text-[#D8B06A]"
  >
    ✦
  </motion.span>


  {/* =====================================================
      CONTENT
  ====================================================== */}

  <div className="relative z-30 flex min-h-[520px] items-center justify-center px-5 py-20">

    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 0.9,
      }}
      className="w-full max-w-lg text-center"
    >

      {/* Label */}

      <p className="text-[9px] uppercase tracking-[0.4em] text-[#D8B06A] sm:text-[10px]">
        One last promise
      </p>


      {/* Small decoration */}

      <div className="mx-auto mt-5 flex items-center justify-center gap-3">

        <span className="h-px w-7 bg-[#D8B06A]/60" />

        <span className="text-[9px] text-[#D8B06A]">
          ✦
        </span>

        <span className="h-px w-7 bg-[#D8B06A]/60" />

      </div>


      {/* Heart */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="
          my-6
          text-2xl
          text-[#F7D9E1]
          drop-shadow-[0_0_15px_rgba(247,217,225,0.5)]
        "
      >
        ♡
      </motion.div>


      {/* Heading */}

      <h2
        className="
          font-serif
          text-4xl
          leading-[1.05]
          text-[#FFF8F3]
          drop-shadow-[0_3px_15px_rgba(0,0,0,0.7)]
          sm:text-5xl
        "
      >
        I'll keep choosing
        <br />

        <span className="italic text-[#F7D9E1]">
          you.
        </span>
      </h2>


      {/* Message */}

      <p
        className="
          mx-auto
          mt-7
          max-w-sm
          text-sm
          leading-7
          text-white/90
          drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]
        "
      >
        On the easy days.
        <br />
        On the difficult ones.
        <br />
        In every new chapter.
      </p>


      {/* Divider */}

      <div className="mx-auto my-7 h-px w-8 bg-[#D8B06A]" />


      {/* Final words */}

      <p
        className="
          font-serif
          text-2xl
          italic
          text-[#F7D9E1]
          drop-shadow-[0_3px_12px_rgba(0,0,0,0.7)]
          sm:text-3xl
        "
      >
        You & me.
        <br />
        Always.
      </p>


      {/* Date */}

      <p className="mt-7 text-[9px] tracking-[0.25em] text-white/60">
        14.06.2019 — ∞
      </p>

    </motion.div>

  </div>

</section>


      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="bg-[#1D0A13] px-5 py-8 text-center">

        <p className="font-serif text-lg italic text-[#F7D9E1]">
          Our story is my favourite story.
        </p>

        <p className="mt-2 text-[8px] uppercase tracking-[0.3em] text-white/25">
          Forever starts here ♡
        </p>

      </footer>

    </main>
  );
}