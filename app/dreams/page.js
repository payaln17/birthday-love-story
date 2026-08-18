"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const dreams = [
  {
    number: "01",
    label: "OUR HOME",
    title: "A little home of our own.",
    text: "A peaceful home somewhere surrounded by green mountains, fresh air and silence. A place that feels like ours, away from all the noise of the world.",
    image: "/dreams/newhome.jpg",
  },
  {
    number: "02",
    label: "OUR EVENINGS",
    title: "Slow evenings with you.",
    text: "Sitting together on our balcony, watching the sunset, listening to romantic songs, having chai or coffee and talking about absolutely everything.",
    image: "/dreams/balcony.jpg",
  },
  {
    number: "03",
    label: "OUR DREAM CAR",
    title: "One day, we'll drive our dream car.",
    text: "Our Mercedes E-Class, long drives, our favourite songs playing and nowhere particular to go. Just you, me and the road.",
    image: "/dreams/mercedes.jpg",
  },
  {
    number: "04",
    label: "OUR WORLD",
    title: "Let's see the world together.",
    text: "There are so many places waiting for us. We want to travel, explore, take countless pictures, get lost in new cities and collect stories from around the world.",
    image: "/dreams/world-tour.png",
  },
  {
    number: "05",
    label: "OUR LITTLE FAMILY",
    title: "Someday, just us... and our two little ones.",
    text: "A small, happy family of our own. Two children, a home full of laughter and a life where the little things become our biggest happiness.",
    image: "/dreams/family.jpg",
  },
  {
    number: "06",
    label: "OUR PEACE",
    title: "A life that belongs only to us.",
    text: "Away from unnecessary opinions, unnecessary drama and everything that once tried to pull us apart. Just peace, love, loyalty and the life we chose together.",
    image: "/dreams/peace.jpg",
  },
];

export default function DreamsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FFF8F3] text-[#24151A]">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden px-5 py-16 sm:min-h-[75vh] sm:px-8">

  {/* =====================================
      BACKGROUND VIDEO
  ====================================== */}

  <video
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    className="
      absolute
      inset-0
      h-full
      w-full
      object-cover
      object-center
    "
  >
    <source src="/dreams/dream-bg.mp4" type="video/mp4" />
  </video>


  {/* =====================================
      DARK OVERLAY
  ====================================== */}

  <div className="absolute inset-0 bg-[#24151A]/45" />

  <div className="absolute inset-0 bg-gradient-to-b from-[#24151A]/30 via-transparent to-[#24151A]/70" />


  {/* =====================================
      SMALL DECORATIONS
  ====================================== */}

  <motion.span
    animate={{
      y: [0, -7, 0],
      opacity: [0.4, 0.8, 0.4],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
    }}
    className="
      absolute
      left-[12%]
      top-[22%]
      text-lg
      text-[#F7D9E1]
    "
  >
    ♡
  </motion.span>


  <motion.span
    animate={{
      y: [0, 6, 0],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
    }}
    className="
      absolute
      right-[13%]
      top-[28%]
      text-xs
      text-[#D8B06A]
    "
  >
    ✦
  </motion.span>


  <span className="absolute bottom-[20%] left-[18%] text-[10px] text-white/40">
    ✦
  </span>


  {/* =====================================
      CONTENT
  ====================================== */}

  <motion.div
    initial={{
      opacity: 0,
      y: 25,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    transition={{
      duration: 0.9,
    }}
    className="
      relative
      z-10
      w-full
      max-w-xl
      text-center
    "
  >

    {/* Pinterest style card */}

    <div
      className="
        mx-auto
       
        
       
       
        px-6
        py-8
        
        sm:px-10
        sm:py-10
      "
    >

      {/* Chapter */}

      <p
        className="
          mb-4
          text-[8px]
          uppercase
          tracking-[0.45em]
          text-[#D8B06A]
          sm:text-[9px]
        "
      >
        Chapter Three
      </p>


      {/* Heading */}

      <h1
        className="
          font-serif
          text-4xl
          leading-[1.08]
          text-[#FFF8F3]
          drop-shadow-lg
          sm:text-5xl
          md:text-6xl
        "
      >
        The Life

        <br />

        <span className="italic text-[#F7D9E1]">
          We Dream Of
        </span>
      </h1>


      {/* Divider */}

      <div className="mx-auto my-5 flex items-center justify-center gap-2">

        <span className="h-px w-7 bg-[#D8B06A]/60" />

        <span className="text-[8px] text-[#D8B06A]">
          ✦
        </span>

        <span className="h-px w-7 bg-[#D8B06A]/60" />

      </div>


      {/* Description */}

      <p
        className="
          mx-auto
          max-w-sm
          text-xs
          leading-6
          text-white/80
          sm:text-sm
        "
      >
        We've already lived through so many chapters.
        <br />

        Now let's imagine the ones still waiting for us.
      </p>


      {/* Emotional line */}

      <p
        className="
          mt-5
          font-serif
          text-lg
          italic
          text-[#F7D9E1]
          sm:text-xl
        "
      >
        Our little dream life. ♡
      </p>

    </div>


    {/* Scroll */}

    <motion.p
      animate={{
        y: [0, 4, 0],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
      }}
      className="
        mt-5
        text-[8px]
        uppercase
        tracking-[0.3em]
        text-white/60
      "
    >
      scroll into our future ↓
    </motion.p>

  </motion.div>

</section>

      {/* =====================================================
          INTRO
      ====================================================== */}

      <section className="px-5 py-24 sm:px-8 md:py-32">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >

          <p className="text-xs uppercase tracking-[0.35em] text-[#C45A72]">
            If I could see our future...
          </p>

          <h2 className="mt-6 font-serif text-4xl leading-tight text-[#4A102A] sm:text-5xl md:text-6xl">
            This is what I see.
          </h2>

          <p className="mt-8 text-base leading-8 text-[#6B555B] sm:text-lg">
            Not a perfect life.
            <br />
            Just a peaceful one.
            <br />
            One where we have each other.
          </p>

        </motion.div>

      </section>


      {/* =====================================================
          DREAM SECTIONS
      ====================================================== */}

      {/* =====================================================
    DREAMS — HALF CIRCLE LAYOUT
====================================================== */}

<section className="overflow-hidden bg-[#FFF8F3] px-4 py-20 sm:px-6 md:py-32">

  <div className="mx-auto max-w-6xl space-y-24 sm:space-y-32 md:space-y-40">

    {dreams.map((dream, index) => {

      const imageLeft = index % 2 === 0;

      return (
        <motion.article
          key={dream.number}
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
          }}
          className="grid grid-cols-2 items-center gap-5 sm:gap-8 md:gap-16"
        >

          {/* =================================================
              IMAGE — LEFT
          ================================================== */}

          {imageLeft && (
            <div className="relative">

              {/* Soft glow */}

              <div
                className="
                  absolute
                  -inset-2
                  rounded-[50%]
                  bg-[#F7D9E1]
                  blur-2xl
                  opacity-60
                  sm:-inset-4
                "
              />

              {/* Half circular image */}

              <div
                className="
                  relative
                  aspect-[4/5]
                  overflow-hidden
                  rounded-r-[50%]
                  rounded-l-[15%]
                  border
                  border-[#D8B06A]/30
                  bg-[#F7D9E1]
                  shadow-[0_20px_50px_rgba(74,16,42,0.12)]
                "
              >

                <img
                  src={dream.image}
                  alt={dream.title}
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-700
                    hover:scale-105
                  "
                />

              </div>

            </div>
          )}


          {/* =================================================
              TEXT — RIGHT
          ================================================== */}

          {imageLeft && (
            <div className="pr-1 sm:pr-4 md:pr-8">

              <div className="flex items-center gap-2 sm:gap-3">

                <span className="font-serif text-2xl text-[#D8B06A] sm:text-4xl">
                  {dream.number}
                </span>

                <span className="h-px w-5 bg-[#D8B06A] sm:w-10" />

              </div>

              <p
                className="
                  mt-2
                  text-[8px]
                  uppercase
                  tracking-[0.2em]
                  text-[#C45A72]
                  sm:mt-3
                  sm:text-[10px]
                  sm:tracking-[0.3em]
                "
              >
                {dream.label}
              </p>

              <h2
                className="
                  mt-3
                  font-serif
                  text-xl
                  leading-tight
                  text-[#4A102A]
                  sm:mt-5
                  sm:text-3xl
                  md:text-5xl
                "
              >
                {dream.title}
              </h2>

              <p
                className="
                  mt-3
                  text-[11px]
                  leading-5
                  text-[#6B555B]
                  sm:mt-5
                  sm:text-sm
                  sm:leading-7
                  md:text-lg
                "
              >
                {dream.text}
              </p>

              <div className="mt-4 text-sm text-[#C45A72] sm:mt-6 sm:text-xl">
                ♡
              </div>

            </div>
          )}


          {/* =================================================
              TEXT — LEFT
          ================================================== */}

          {!imageLeft && (
            <div className="order-1 pl-1 text-right sm:pl-4 md:pl-8">

              <div className="flex items-center justify-end gap-2 sm:gap-3">

                <span className="h-px w-5 bg-[#D8B06A] sm:w-10" />

                <span className="font-serif text-2xl text-[#D8B06A] sm:text-4xl">
                  {dream.number}
                </span>

              </div>

              <p
                className="
                  mt-2
                  text-[8px]
                  uppercase
                  tracking-[0.2em]
                  text-[#C45A72]
                  sm:mt-3
                  sm:text-[10px]
                  sm:tracking-[0.3em]
                "
              >
                {dream.label}
              </p>

              <h2
                className="
                  mt-3
                  font-serif
                  text-xl
                  leading-tight
                  text-[#4A102A]
                  sm:mt-5
                  sm:text-3xl
                  md:text-5xl
                "
              >
                {dream.title}
              </h2>

              <p
                className="
                  mt-3
                  ml-auto
                  max-w-xl
                  text-[11px]
                  leading-5
                  text-[#6B555B]
                  sm:mt-5
                  sm:text-sm
                  sm:leading-7
                  md:text-lg
                "
              >
                {dream.text}
              </p>

              <div className="mt-4 text-sm text-[#C45A72] sm:mt-6 sm:text-xl">
                ♡
              </div>

            </div>
          )}


          {/* =================================================
              IMAGE — RIGHT
          ================================================== */}

          {!imageLeft && (
            <div className="relative order-2">

              <div
                className="
                  absolute
                  -inset-2
                  rounded-[50%]
                  bg-[#F7D9E1]
                  blur-2xl
                  opacity-60
                  sm:-inset-4
                "
              />

              <div
                className="
                  relative
                  aspect-[4/5]
                  overflow-hidden
                  rounded-l-[50%]
                  rounded-r-[15%]
                  border
                  border-[#D8B06A]/30
                  bg-[#F7D9E1]
                  shadow-[0_20px_50px_rgba(74,16,42,0.12)]
                "
              >

                <img
                  src={dream.image}
                  alt={dream.title}
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-700
                    hover:scale-105
                  "
                />

              </div>

            </div>
          )}

        </motion.article>
      );
    })}

  </div>

</section>


     


     {/* =====================================================
    FINAL DREAM — PINTERESTY / EMOTIONAL SECTION
===================================================== */}

<section
  className="
    relative
    isolate
    min-h-[520px]
    overflow-hidden
    px-5
    py-24
    text-white
    sm:min-h-[560px]
    sm:px-8
    sm:py-28
  "
>

  {/* =====================================================
      BACKGROUND IMAGE
  ===================================================== */}

  <div
    className="
      absolute
      inset-0
      z-[-2]
      bg-cover
      bg-center
      bg-no-repeat
    "
    style={{
      backgroundImage: "url('/dreams/final-dream.jpg')",
    }}
  />


  {/* =====================================================
      SOFT DARK OVERLAY
  ===================================================== */}

  <div
    className="
      absolute
      inset-0
      z-[-1]
      bg-[#2A0D1A]/45
    "
  />


  {/* =====================================================
      CINEMATIC GRADIENT
  ===================================================== */}

  <div
    className="
      absolute
      inset-0
      z-[-1]
      bg-gradient-to-b
      from-[#2A0D1A]/60
      via-[#2A0D1A]/20
      to-[#2A0D1A]/75
    "
  />


  {/* =====================================================
      SOFT PINK GLOW
  ===================================================== */}

  <div
    className="
      pointer-events-none
      absolute
      -left-32
      top-1/2
      h-72
      w-72
      -translate-y-1/2
      rounded-full
      bg-[#C45A72]/20
      blur-[110px]
    "
  />


  {/* =====================================================
      SOFT GOLD GLOW
  ===================================================== */}

  <div
    className="
      pointer-events-none
      absolute
      -right-32
      bottom-0
      h-80
      w-80
      rounded-full
      bg-[#D8B06A]/10
      blur-[120px]
    "
  />


  {/* =====================================================
      FLOATING DECORATIONS
  ===================================================== */}

  <motion.span
    animate={{
      y: [0, -8, 0],
      opacity: [0.25, 0.7, 0.25],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      pointer-events-none
      absolute
      left-[10%]
      top-[20%]
      text-xs
      text-[#D8B06A]
      sm:text-sm
    "
  >
    ✦
  </motion.span>


  <motion.span
    animate={{
      y: [0, 8, 0],
      opacity: [0.25, 0.6, 0.25],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      pointer-events-none
      absolute
      right-[10%]
      bottom-[20%]
      text-lg
      text-[#F7D9E1]
    "
  >
    ♡
  </motion.span>


  {/* =====================================================
      MAIN CONTENT
  ===================================================== */}

  <motion.div
    initial={{
      opacity: 0,
      y: 35,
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
      ease: "easeOut",
    }}
    className="
      relative
      z-10
      mx-auto
      max-w-2xl
      text-center
    "
  >

    {/* =================================================
        SMALL LABEL
    ================================================= */}

    <p
      className="
        text-[9px]
        uppercase
        tracking-[0.45em]
        text-[#D8B06A]
        drop-shadow-md
        sm:text-[10px]
      "
    >
      One last thing
    </p>


    {/* =================================================
        DECORATIVE DIVIDER
    ================================================= */}

    <div className="mx-auto mt-6 flex items-center justify-center gap-3">

      <span className="h-px w-8 bg-[#D8B06A]/60" />

      <span className="text-[9px] text-[#D8B06A]">
        ✦
      </span>

      <span className="h-px w-8 bg-[#D8B06A]/60" />

    </div>


    {/* =================================================
        MAIN HEADING
    ================================================= */}

    <h2
      className="
        mt-8
        font-serif
        text-4xl
        leading-[1.15]
        text-[#FFF8F3]
        drop-shadow-[0_3px_20px_rgba(0,0,0,0.65)]
        sm:text-5xl
        md:text-6xl
      "
    >

      I don't know exactly

      <br />

      <span className="text-[#F7D9E1]">
        what the future holds.
      </span>

    </h2>


    {/* =================================================
        EMOTIONAL PARAGRAPH
    ================================================= */}

    <p
      className="
        mx-auto
        mt-7
        max-w-md
        text-sm
        leading-7
        text-[#FFF8F3]/90
        drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]
        sm:text-base
      "
    >

      But I know who I want beside me

      <br className="hidden sm:block" />

      when we find out.

    </p>


    {/* =================================================
        ANIMATED HEART
    ================================================= */}

    <motion.div
      animate={{
        scale: [1, 1.08, 1],
        opacity: [0.7, 1, 0.7],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
        my-8
        text-xl
        text-[#F7D9E1]
        drop-shadow-lg
      "
    >
      ♡
    </motion.div>


    {/* =================================================
        YOU
    ================================================= */}

    <motion.p
      initial={{
        opacity: 0,
        scale: 0.95,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay: 0.2,
        duration: 0.7,
      }}
      className="
        font-serif
        text-4xl
        italic
        text-[#F7D9E1]
        drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]
        sm:text-5xl
      "
    >
      You.
    </motion.p>


    {/* =================================================
        SMALL GOLD LINE
    ================================================= */}

    <div className="mx-auto mt-7 h-px w-12 bg-[#D8B06A]/70" />


    {/* =================================================
        FINAL LINE
    ================================================= */}

    <p
      className="
        mt-6
        font-serif
        text-lg
        text-[#FFF8F3]
        drop-shadow-md
        sm:text-xl
      "
    >
      And that's enough for me. ❤️
    </p>


    {/* =================================================
        CTA
    ================================================= */}

    <Link
      href="/marry-me"
      className="
        group
        mt-9
        inline-flex
        items-center
        gap-3
        rounded-full
        border
        border-[#D8B06A]/60
        bg-[#2A0D1A]/35
        px-6
        py-3
        text-xs
        font-medium
        tracking-wide
        text-[#D8B06A]
        shadow-[0_10px_35px_rgba(0,0,0,0.25)]
        backdrop-blur-sm
        transition-all
        duration-500
        hover:border-[#D8B06A]
        hover:bg-[#D8B06A]
        hover:text-[#2A0D1A]
        hover:shadow-[0_15px_45px_rgba(216,176,106,0.3)]
        sm:px-7
        sm:py-3.5
        sm:text-sm
      "
    >

      <span>
        There is something I want to ask you
      </span>

      <span
        className="
          transition-transform
          duration-300
          group-hover:translate-x-1
        "
      >
        →
      </span>

    </Link>


    {/* =================================================
        BOTTOM WHISPER
    ================================================= */}

    <p
      className="
        mt-8
        text-[8px]
        uppercase
        tracking-[0.3em]
        text-white/40
      "
    >
      Until then, I'll keep choosing you.
    </p>

  </motion.div>

</section>

    </main>
  );
}