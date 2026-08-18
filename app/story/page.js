"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F3] text-[#24151A] overflow-hidden">

      {/* =========================================
          HERO
      ========================================== */}

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-5 sm:px-8 py-20">

  {/* ================= BACKGROUND IMAGE ================= */}
  <motion.div
    initial={{ scale: 1.08 }}
    animate={{ scale: 1 }}
    transition={{ duration: 2.5, ease: "easeOut" }}
    className="absolute inset-0"
  >
    <img
      src="/memories/beginning-bg.png"
      alt="Our beginning"
      className="w-full h-full object-cover"
    />
  </motion.div>

  {/* ================= DARK / ROMANTIC OVERLAY ================= */}
  <div className="absolute inset-0 bg-[#2B0718]/55" />

  <div className="absolute inset-0 bg-gradient-to-b from-[#2B0718]/40 via-[#4A102A]/30 to-[#18030D]/70" />

  {/* ================= SOFT GLOW ================= */}
  <div className="absolute top-10 left-[-80px] w-72 h-72 bg-[#F7D9E1]/30 rounded-full blur-[100px]" />

  <div className="absolute bottom-0 right-[-80px] w-80 h-80 bg-[#D8B06A]/20 rounded-full blur-[110px]" />

  {/* ================= FLOATING HEARTS ================= */}

  <motion.div
    animate={{
      y: [0, -18, 0],
      opacity: [0.3, 0.7, 0.3],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute top-[20%] left-[12%] text-[#F7D9E1]/60 text-2xl"
  >
    ♡
  </motion.div>

  <motion.div
    animate={{
      y: [0, 20, 0],
      opacity: [0.2, 0.6, 0.2],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1,
    }}
    className="absolute top-[30%] right-[15%] text-[#D8B06A]/70 text-xl"
  >
    ✦
  </motion.div>

  <motion.div
    animate={{
      y: [0, -15, 0],
      opacity: [0.2, 0.5, 0.2],
    }}
    transition={{
      duration: 4.5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 2,
    }}
    className="absolute bottom-[20%] left-[20%] text-[#F7D9E1]/50 text-lg"
  >
    ♡
  </motion.div>


  {/* ================= MAIN CONTENT ================= */}

  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    className="relative z-10 text-center max-w-4xl w-full"
  >

    {/* Chapter */}
    <motion.div
      initial={{ opacity: 0, letterSpacing: "0.1em" }}
      animate={{ opacity: 1, letterSpacing: "0.5em" }}
      transition={{ duration: 1.2, delay: 0.3 }}
      className="text-[#F7D9E1] uppercase text-[10px] sm:text-xs md:text-sm mb-7"
    >
      Chapter One
    </motion.div>


    {/* Decorative line */}
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: 70 }}
      transition={{ duration: 1, delay: 0.7 }}
      className="h-[1px] bg-[#D8B06A] mx-auto mb-7"
    />


    {/* Main Heading */}
    <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.05] tracking-tight drop-shadow-2xl">
      Our Beginning
    </h1>


    {/* Subtitle */}
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="mt-7 text-base sm:text-lg md:text-xl text-[#FBECEF] max-w-2xl mx-auto leading-relaxed"
    >
      Every love story has a beginning.
      <br />

      <span className="italic text-[#F7D9E1]">
        Ours began on a road in Bhandup...
      </span>
    </motion.p>


    {/* ================= DATE CARD ================= */}

    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: 1.3,
        duration: 1,
        type: "spring",
      }}
      className="mt-12 mx-auto w-fit"
    >

      <div className="relative px-8 sm:px-12 py-5 sm:py-6 rounded-2xl
                      bg-white/10 backdrop-blur-md
                      border border-white/20
                      shadow-[0_10px_40px_rgba(0,0,0,0.25)]">

        {/* Golden glow */}
        <div className="absolute inset-0 rounded-2xl bg-[#D8B06A]/10 blur-xl" />

        <div className="relative">

          <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#F7D9E1] mb-2">
            The Day It All Began
          </p>

          <span className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F3D99A] tracking-wider">
            14 • 06 • 2019
          </span>

        </div>

      </div>

    </motion.div>


    {/* Bottom message */}
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 1 }}
      className="mt-7"
    >

      <p className="text-xs sm:text-sm text-white/70 tracking-wide">
        The day everything really started.
      </p>

      <div className="mt-4 text-[#D8B06A] text-xl">
        ♡
      </div>

    </motion.div>

  </motion.div>


  {/* ================= BOTTOM FADE ================= */}

  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#18030D] to-transparent" />

</section>


     {/* =========================================
    TWO HOURS EARLY — CINEMATIC SECTION
========================================== */}

<section className="relative min-h-screen overflow-hidden bg-[#2A0718] text-white px-5 sm:px-8 py-24 md:py-32">

  {/* Background Glow */}
  <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#C45A72]/20 rounded-full blur-[120px]" />

  <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#D8B06A]/15 rounded-full blur-[120px]" />

  {/* Subtle Grid */}
  <div
    className="absolute inset-0 opacity-[0.035]"
    style={{
      backgroundImage:
        "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
      backgroundSize: "60px 60px",
    }}
  />

  {/* Floating Decorative Elements */}

  <motion.div
    animate={{
      y: [0, -15, 0],
      opacity: [0.2, 0.5, 0.2],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute top-[15%] left-[8%] text-[#D8B06A] text-2xl"
  >
    ✦
  </motion.div>

  <motion.div
    animate={{
      y: [0, 15, 0],
      opacity: [0.2, 0.6, 0.2],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1,
    }}
    className="absolute bottom-[20%] right-[10%] text-[#F7D9E1] text-3xl"
  >
    ♡
  </motion.div>


  {/* Main Container */}

  <div className="relative z-10 max-w-6xl mx-auto">

    {/* Chapter Label */}

    <motion.div
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-16"
    >

      <p className="text-[#D8B06A] uppercase tracking-[0.5em] text-[10px] sm:text-xs">
        Chapter Two
      </p>

      <div className="flex items-center justify-center gap-4 mt-5">

        <div className="h-[1px] w-12 bg-[#D8B06A]/50" />

        <span className="text-[#F7D9E1] text-sm">
          02
        </span>

        <div className="h-[1px] w-12 bg-[#D8B06A]/50" />

      </div>

    </motion.div>


    {/* ================= MAIN STORY CARD ================= */}

    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="relative"
    >

      <div className="
        relative
        rounded-[2rem]
        border border-white/10
        bg-white/[0.04]
        backdrop-blur-md
        overflow-hidden
        shadow-[0_30px_100px_rgba(0,0,0,0.35)]
      ">

        {/* Gold Vertical Line */}

        <div className="
          absolute
          left-1/2
          top-0
          bottom-0
          w-[1px]
          bg-gradient-to-b
          from-transparent
          via-[#D8B06A]/40
          to-transparent
          hidden md:block
        " />


        <div className="grid md:grid-cols-2">

          {/* ================= LEFT — TIME ================= */}

          <div className="
            relative
            flex
            flex-col
            items-center
            justify-center
            min-h-[420px]
            px-8
            py-16
            overflow-hidden
          ">

            {/* Huge background number */}

            <span className="
              absolute
              font-serif
              text-[15rem]
              md:text-[18rem]
              font-bold
              text-white/[0.025]
              leading-none
              select-none
            ">
              12
            </span>


            {/* Clock Circle */}

            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                delay: 0.3,
                type: "spring",
              }}
              className="
                relative
                w-48
                h-48
                md:w-60
                md:h-60
                rounded-full
                border
                border-[#D8B06A]/40
                flex
                items-center
                justify-center
              "
            >

              {/* Inner circle */}

              <div className="
                absolute
                inset-4
                rounded-full
                border
                border-white/10
              " />

              {/* Clock hand */}

              <motion.div
                initial={{ rotate: -90 }}
                whileInView={{ rotate: -30 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.5,
                  delay: 0.6,
                }}
                className="
                  absolute
                  w-[2px]
                  h-20
                  bg-[#D8B06A]
                  origin-bottom
                  bottom-1/2
                  left-1/2
                "
              />

              <div className="
                absolute
                w-3
                h-3
                rounded-full
                bg-[#D8B06A]
                left-1/2
                top-1/2
                -translate-x-1/2
                -translate-y-1/2
              " />

            </motion.div>


            {/* Time */}

            <div className="relative mt-8 text-center">

              <p className="
                text-[#D8B06A]
                uppercase
                tracking-[0.5em]
                text-xs
                mb-3
              ">
                You arrived
              </p>

              <h3 className="
                font-serif
                text-5xl
                md:text-6xl
                text-white
              ">
                12 PM
              </h3>

              <p className="
                mt-3
                text-[#F7D9E1]/60
                text-sm
              ">
                Two hours before we planned.
              </p>

            </div>

          </div>


          {/* ================= RIGHT — STORY ================= */}

          <div className="
            flex
            flex-col
            justify-center
            px-8
            sm:px-12
            md:px-16
            py-16
          ">

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="
                uppercase
                tracking-[0.35em]
                text-[#D8B06A]
                text-xs
                mb-6
              "
            >
              A tiny beginning
            </motion.p>


            <motion.h2
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="
                font-serif
                text-4xl
                sm:text-5xl
                md:text-6xl
                leading-[1.05]
              "
            >
              You came
              <br />

              <span className="text-[#F7D9E1] italic">
                two hours early.
              </span>
            </motion.h2>


            {/* Decorative Line */}

            <div className="flex items-center gap-4 my-8">

              <div className="w-16 h-[1px] bg-[#D8B06A]" />

              <span className="text-[#D8B06A]">
                ♡
              </span>

            </div>


            {/* Story */}

            <div className="
              space-y-5
              text-[#F7D9E1]/80
              text-base
              md:text-lg
              leading-8
            ">

              <p>
                I had asked you to come at{" "}
                <strong className="text-white">
                  2 PM.
                </strong>
              </p>

              <p>
                But somehow, you understood it as{" "}
                <span className="text-white font-medium">
                  12 PM.
                </span>
              </p>

              <p>
                And there you were...
                <br />

                <span className="
                  text-white
                  font-semibold
                  text-lg
                  md:text-xl
                ">
                  two hours early, waiting for me.
                </span>
              </p>

              <p className="text-[#F7D9E1]/60">
                Maybe that was our first little sign
                that you were always going to be
                a little too excited to see me.
              </p>

            </div>


            {/* Bottom Quote */}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="
                mt-10
                pt-6
                border-t
                border-white/10
              "
            >

              <p className="
                font-serif
                italic
                text-[#D8B06A]
                text-lg
              ">
                “Maybe you were early...
                because our story couldn't wait.”
              </p>

            </motion.div>

          </div>

        </div>

      </div>

    </motion.div>


    {/* ================= BOTTOM DATE ================= */}

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 1.2 }}
      className="text-center mt-12"
    >

      <p className="
        text-white/30
        text-[10px]
        uppercase
        tracking-[0.4em]
      ">
        14 June 2019
      </p>

    </motion.div>

  </div>

</section>


     {/* =========================================
    COIN BOX MEMORY — THE MEMORY
========================================== */}
{/* =========================================
    COIN BOX MEMORY — THE MEMORY
========================================== */}

<section className="relative min-h-screen overflow-hidden text-white px-5 sm:px-8 py-24 md:py-32">

  {/* =========================================
      TELEPHONE BACKGROUND IMAGE
  ========================================== */}

  <motion.div
    initial={{ scale: 1.08, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 2 }}
    className="absolute inset-0"
  >
    <img
      src="/memories/telephone.jpg"
      alt="Old telephone memory"
      className="
        w-full
        h-full
        object-cover
        object-center
      "
    />
  </motion.div>


  {/* =========================================
      CINEMATIC OVERLAY
  ========================================== */}

  <div className="
    absolute
    inset-0
    bg-[#260914]/45
  " />


  {/* Gradient for readability */}

  <div className="
    absolute
    inset-0
    bg-gradient-to-b
    from-[#260914]/65
    via-[#4A102A]/35
    to-[#18030D]/80
  " />


  {/* Soft warm glow */}

  <div className="
    absolute
    top-1/2
    left-1/2
    -translate-x-1/2
    -translate-y-1/2
    w-[400px]
    h-[400px]
    sm:w-[550px]
    sm:h-[550px]
    rounded-full
    bg-[#D8B06A]/10
    blur-[110px]
  " />


  {/* =========================================
      CONTENT
  ========================================== */}

  <div className="relative z-10 max-w-6xl mx-auto">


    {/* =========================================
        CHAPTER
    ========================================== */}

    <motion.div
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center"
    >

      <p className="
        uppercase
        tracking-[0.5em]
        text-[#F3D99A]
        text-[10px]
        sm:text-xs
      ">
        Chapter Three
      </p>

      <div className="
        flex
        justify-center
        items-center
        gap-4
        mt-5
      ">

        <div className="w-12 h-[1px] bg-[#D8B06A]/60" />

        <span className="text-[#D8B06A]">
          ✦
        </span>

        <div className="w-12 h-[1px] bg-[#D8B06A]/60" />

      </div>

    </motion.div>


    {/* =========================================
        TITLE
    ========================================== */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="text-center mt-10"
    >

      <p className="
        text-[#F7D9E1]/80
        text-sm
        tracking-wide
        mb-3
      ">
        Before smartphones.
      </p>

      <h2 className="
        font-serif
        text-4xl
        sm:text-5xl
        md:text-6xl
        lg:text-7xl
        leading-tight
        drop-shadow-lg
      ">
        One little{" "}

        <span className="
          text-[#F3D99A]
          italic
        ">
          coin box.
        </span>
      </h2>

    </motion.div>


    {/* =========================================
        COIN BOX VISUAL
    ========================================== */}

    <motion.div
      initial={{
        opacity: 0,
        scale: 0.8,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        delay: 0.3,
        duration: 1,
        type: "spring",
      }}
      className="
        flex
        justify-center
        mt-10
      "
    >

      

    </motion.div>


    {/* =========================================
        STORY
    ========================================== */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: 0.5,
        duration: 1,
      }}
      className="
        max-w-2xl
        mx-auto
        text-center
        mt-10
      "
    >

      <p className="
        uppercase
        tracking-[0.4em]
        text-[#D8B06A]
        text-[10px]
        sm:text-xs
        mb-5
      ">
        10th Standard
      </p>


      <p className="
        text-base
        sm:text-lg
        md:text-xl
        leading-8
        text-[#F7D9E1]/90
      ">
        I didn't have a phone of my own.
        <br />

        Papa would give me{" "}

        <span className="
          text-white
          font-semibold
        ">
          ₹20
        </span>{" "}
        for school.
      </p>


      <p className="
        mt-5
        text-base
        sm:text-lg
        md:text-xl
        leading-8
        text-[#F7D9E1]/75
      ">
        And somehow, that little coin box
        became my way of saving something
        much more important.
      </p>


      {/* =========================================
          EMOTIONAL LINE
      ========================================== */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{ once: true }}
        transition={{
          delay: 1,
          duration: 0.8,
        }}
        className="mt-9"
      >

        <div className="
          flex
          justify-center
          items-center
          gap-4
          mb-5
        ">

          <div className="w-10 h-[1px] bg-[#D8B06A]/50" />

          <span className="text-[#D8B06A]">
            ♡
          </span>

          <div className="w-10 h-[1px] bg-[#D8B06A]/50" />

        </div>


        <p className="
          font-serif
          italic
          text-2xl
          sm:text-3xl
          md:text-4xl
          text-white
          drop-shadow-lg
        ">
          Not for chocolates.
          <br />

          Not for anything else.
          <br />

          <span className="text-[#F3D99A]">
            For calling you. ❤️
          </span>
        </p>

      </motion.div>

    </motion.div>


    {/* =========================================
        BOTTOM
    ========================================== */}

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 1.4 }}
      className="
        text-center
        mt-14
        text-white/40
        text-xs
        tracking-wide
      "
    >
      Some little things hold the biggest memories.
    </motion.p>

  </div>

</section>


      
{/* =========================================
    THE LITTLE PROBLEM — COMPACT VERSION
========================================== */}

<section className="relative overflow-hidden bg-[#F8E9E8] px-5 py-20 sm:px-8 sm:py-28 md:py-32">

  {/* =====================================================
      BACKGROUND
  ====================================================== */}

  <div className="pointer-events-none absolute inset-0">

    {/* Soft paper glow */}
    <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#F7D9E1]/70 blur-[100px]" />

    <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-[#D8B06A]/20 blur-[120px]" />

    {/* tiny paper texture */}
    <div
      className="absolute inset-0 opacity-[0.035]"
      style={{
        backgroundImage:
          "radial-gradient(#4A102A 0.7px, transparent 0.7px)",
        backgroundSize: "18px 18px",
      }}
    />

  </div>


  {/* =====================================================
      FLOATING DECORATIONS
  ====================================================== */}

  <motion.span
    animate={{
      y: [0, -12, 0],
      rotate: [-5, 5, -5],
      opacity: [0.3, 0.7, 0.3],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute
      left-[7%]
      top-[15%]
      text-2xl
      text-[#C45A72]
      sm:text-3xl
    "
  >
    ♡
  </motion.span>


  <motion.span
    animate={{
      y: [0, 10, 0],
      rotate: [0, 8, 0],
      opacity: [0.3, 0.8, 0.3],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
    }}
    className="
      absolute
      right-[8%]
      top-[20%]
      text-xl
      text-[#D8B06A]
    "
  >
    ✦
  </motion.span>


  <motion.span
    animate={{
      y: [0, -10, 0],
      opacity: [0.2, 0.6, 0.2],
    }}
    transition={{
      duration: 4.5,
      repeat: Infinity,
    }}
    className="
      absolute
      bottom-[15%]
      left-[10%]
      text-xl
      text-[#C45A72]/60
    "
  >
    ♡
  </motion.span>


  {/* =====================================================
      MAIN CONTENT
  ====================================================== */}

  <div className="relative z-10 mx-auto max-w-6xl">


    {/* =====================================================
        PINTEREST HEADER
    ====================================================== */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
      className="mx-auto mb-16 max-w-2xl text-center"
    >

      <p className="
        text-[9px]
        uppercase
        tracking-[0.45em]
        text-[#C45A72]
        sm:text-[10px]
      ">
        The little problem
      </p>


      <div className="mx-auto mt-5 flex items-center justify-center gap-3">

        <span className="h-px w-10 bg-[#D8B06A]/60" />

        <span className="text-xs text-[#D8B06A]">
          ✦
        </span>

        <span className="h-px w-10 bg-[#D8B06A]/60" />

      </div>


      <h2 className="
        mt-6
        font-serif
        text-4xl
        leading-tight
        text-[#4A102A]
        sm:text-5xl
        md:text-6xl
      ">
        We had a plan...
        <br />

        <span className="italic text-[#C45A72]">
          sort of.
        </span>
      </h2>


      <p className="
        mx-auto
        mt-5
        max-w-md
        text-sm
        leading-7
        text-[#6B555B]
      ">
        And somehow, our first little adventure
        went beautifully wrong.
      </p>

    </motion.div>



    {/* =====================================================
        PINTEREST SCRAPBOOK
    ====================================================== */}

    <div className="
      grid
      gap-8
      md:grid-cols-12
      md:items-start
    ">


      {/* =====================================================
          LEFT — PLAN POLAROID
      ====================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          x: -40,
          rotate: -3,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
          rotate: -3,
        }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        whileHover={{
          rotate: -1,
          y: -5,
        }}
        className="
          relative
          md:col-span-5
        "
      >

        {/* Tape */}

        <div className="
          absolute
          -top-4
          left-1/2
          z-20
          h-10
          w-28
          -translate-x-1/2
          rotate-[-3deg]
          bg-[#E8D2B9]/70
          shadow-sm
        " />


        {/* Polaroid */}

        <div className="
          relative
          bg-[#FFFDF9]
          p-4
          pb-8
          shadow-[0_20px_45px_rgba(74,16,42,0.15)]
        ">

          {/* Fake photo */}

          <div className="
            relative
            flex
            h-56
            items-center
            justify-center
            overflow-hidden
            bg-[#F2DDE0]
            sm:h-64
          ">

            <div className="
              absolute
              inset-0
              bg-gradient-to-br
              from-[#F7D9E1]
              via-[#EBC5CD]
              to-[#D9AAB7]
            " />

            <div className="
              relative
              text-center
              text-[#4A102A]
            ">

              <div className="text-5xl">
                📍
              </div>

              <p className="
                mt-3
                font-serif
                text-2xl
              ">
                Madhuban
              </p>

              <p className="
                mt-1
                text-[9px]
                uppercase
                tracking-[0.3em]
                text-[#C45A72]
              ">
                Bhandup
              </p>

            </div>

          </div>


          {/* Caption */}

          <div className="mt-5">

            <p className="
              text-[9px]
              uppercase
              tracking-[0.3em]
              text-[#D8B06A]
            ">
              The original plan
            </p>

            <h3 className="
              mt-2
              font-serif
              text-3xl
              text-[#4A102A]
            ">
              Madhuban Garden
            </h3>

            <p className="
              mt-3
              text-sm
              leading-6
              text-[#6B555B]
            ">
              We were supposed to meet here.
              Simple plan. Simple day.
              What could possibly go wrong?
            </p>

          </div>


          <div className="
            mt-5
            font-serif
            text-xl
            text-[#C45A72]
          ">
            ♡
          </div>

        </div>

      </motion.div>



      {/* =====================================================
          MIDDLE — WRONG PLACE NOTE
      ====================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
          rotate: 2,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          rotate: 2,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.9,
          delay: 0.15,
        }}
        whileHover={{
          rotate: 0,
          y: -5,
        }}
        className="
          relative
          md:col-span-7
          md:mt-16
        "
      >

        {/* Tape */}

        <div className="
          absolute
          -top-4
          right-10
          z-20
          h-10
          w-24
          rotate-6
          bg-[#D8B06A]/30
        " />


        <div className="
          relative
          overflow-hidden
          rounded-sm
          bg-[#4A102A]
          px-7
          py-9
          shadow-[0_25px_60px_rgba(42,13,26,0.25)]
          sm:px-10
          sm:py-12
        ">

          {/* Decorative circle */}

          <div className="
            pointer-events-none
            absolute
            -right-20
            -top-20
            h-52
            w-52
            rounded-full
            border
            border-[#D8B06A]/10
          " />

          <div className="
            pointer-events-none
            absolute
            -bottom-20
            -left-20
            h-48
            w-48
            rounded-full
            bg-[#C45A72]/10
            blur-3xl
          " />


          <div className="relative">

            <p className="
              text-[9px]
              uppercase
              tracking-[0.35em]
              text-[#D8B06A]
            ">
              Plot twist
            </p>


            <h3 className="
              mt-5
              font-serif
              text-4xl
              leading-tight
              text-[#FFF8F3]
              sm:text-5xl
            ">
              Wrong place.
              <br />

              <span className="italic text-[#F7D9E1]">
                Obviously.
              </span>
            </h3>


            <div className="
              my-7
              h-px
              w-12
              bg-[#D8B06A]
            " />


            <p className="
              text-sm
              leading-7
              text-[#F7D9E1]/75
              sm:text-base
            ">
              You weren't waiting at Madhuban.
              <br />

              You were somewhere completely different...
            </p>


            <div className="
              mt-7
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-white/10
              bg-white/5
              px-4
              py-2
            ">

              <span className="text-lg">
                😂
              </span>

              <span className="
                text-xs
                text-white/70
              ">
                Near the station.
              </span>

            </div>


            <p className="
              mt-7
              font-serif
              text-lg
              italic
              text-[#D8B06A]
            ">
              "Our first date was already
              becoming a story."
            </p>

          </div>

        </div>

      </motion.div>



      {/* =====================================================
          PHONE CALL — CENTER FEATURE
      ====================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.9,
          delay: 0.25,
        }}
        className="
          relative
          md:col-span-8
          md:col-start-3
        "
      >

        {/* Small label above */}

        <div className="
          absolute
          -top-4
          left-8
          z-20
          rotate-[-2deg]
          bg-[#F1D7B5]
          px-4
          py-2
          text-[8px]
          uppercase
          tracking-[0.25em]
          text-[#4A102A]
          shadow-sm
        ">
          Important call
        </div>


        <div className="
          rounded-[1.5rem]
          border
          border-[#4A102A]/10
          bg-[#FFFDF9]
          p-6
          shadow-[0_25px_60px_rgba(74,16,42,0.13)]
          sm:p-9
          md:p-10
        ">

          <div className="
            flex
            flex-col
            gap-7
            sm:flex-row
            sm:items-center
          ">


            {/* Phone */}

            <motion.div
              animate={{
                y: [0, -6, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                mx-auto
                flex
                h-20
                w-20
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-[#4A102A]
                text-3xl
                shadow-[0_12px_30px_rgba(74,16,42,0.25)]
                sm:mx-0
                sm:h-24
                sm:w-24
              "
            >
              ☎
            </motion.div>


            {/* Story */}

            <div className="text-center sm:text-left">

              <p className="
                text-[9px]
                uppercase
                tracking-[0.35em]
                text-[#C45A72]
              ">
                The phone call
              </p>


              <h3 className="
                mt-3
                font-serif
                text-3xl
                leading-tight
                text-[#4A102A]
                sm:text-4xl
              ">
                So I borrowed
                <br className="hidden sm:block" />
                a girl's phone...
              </h3>


              <p className="
                mt-4
                text-sm
                leading-6
                text-[#6B555B]
                sm:text-base
              ">
                And called the number
                I somehow still remembered.
              </p>


              <div className="
                mt-5
                inline-block
                border-l-2
                border-[#D8B06A]
                pl-4
              ">

                <p className="
                  font-serif
                  text-base
                  italic
                  text-[#C45A72]
                  sm:text-lg
                ">
                  One borrowed phone.
                  <br />
                  One remembered number.
                </p>

              </div>

            </div>

          </div>

        </div>

      </motion.div>

    </div>



    {/* =====================================================
        FINAL PINTEREST QUOTE
    ====================================================== */}

    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: 0.3,
      }}
      className="
        mx-auto
        mt-16
        max-w-2xl
        text-center
      "
    >

      <div className="
        mx-auto
        mb-5
        h-px
        w-10
        bg-[#D8B06A]
      " />

      <p className="
        font-serif
        text-2xl
        italic
        leading-relaxed
        text-[#4A102A]
        sm:text-3xl
      ">
        "And somehow,
        <br />
        we still found each other."
      </p>


      <div className="
        mt-5
        text-xl
        text-[#C45A72]
      ">
        ♡
      </div>


      <p className="
        mt-3
        text-[9px]
        uppercase
        tracking-[0.35em]
        text-[#6B555B]/60
      ">
        Maybe that was the first sign.
      </p>

    </motion.div>


  </div>


  {/* =====================================================
      BOTTOM FADE
  ====================================================== */}

  <div className="
    pointer-events-none
    absolute
    bottom-0
    left-0
    right-0
    h-24
    bg-gradient-to-t
    from-[#F8E9E8]
    to-transparent
  " />

</section>

      {/* =========================================
          FIRST MEETING
      ========================================== */}

      <section className="min-h-screen bg-[#24151A] text-white px-6 py-24 flex items-center">

        <div className="max-w-5xl mx-auto">

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">

    {/* Photo 1 */}
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: -3 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="
        bg-white
        p-3
        md:p-4
        rounded-sm
        shadow-2xl
      "
    >
      <div className="aspect-[4/5] overflow-hidden">

        <img
          src="/memories/first-meeting-1.jpg"
          alt="Our first meeting"
          className="
            w-full
            h-full
            object-cover
            hover:scale-105
            transition-transform
            duration-700
          "
        />

      </div>

      <p className="text-center text-[#4A102A] font-serif text-lg mt-4">
        The day we finally met ❤️
      </p>

    </motion.div>


    {/* Photo 2 */}
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 3 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="
        bg-white
        p-3
        md:p-4
        rounded-sm
        shadow-2xl
      "
    >
      <div className="aspect-[4/5] overflow-hidden">

        <img
          src="/memories/first-meeting-2.png"
          alt="Our first memory together"
          className="
            w-full
            h-full
            object-cover
            hover:scale-105
            transition-transform
            duration-700
          "
        />

      </div>

      <p className="text-center text-[#4A102A] font-serif text-lg mt-4">
        And the memories began... ❤️
      </p>

    </motion.div>

  </div>

</div>

      </section>


      {/* =========================================
          FIRST KISS
      ========================================== */}

      {/* =========================================
    FIRST KISS — CINEMATIC MEMORY
========================================== */}

<section className="relative min-h-screen overflow-hidden flex items-center justify-center px-5 sm:px-8 py-24">

  {/* =========================================
      BACKGROUND IMAGE
  ========================================== */}

  <motion.div
    initial={{ scale: 1.08 }}
    whileInView={{ scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 2.5, ease: "easeOut" }}
    className="absolute inset-0"
  >
    <img
      src="/memories/first-kiss.jpg"
      alt="Our first kiss"
      className="w-full h-full object-cover"
    />
  </motion.div>


  {/* =========================================
      DARK ROMANTIC OVERLAY
  ========================================== */}

  <div className="absolute inset-0 bg-[#250613]/60" />

  <div className="
    absolute
    inset-0
    bg-gradient-to-b
    from-[#2B0718]/50
    via-[#4A102A]/35
    to-[#18030D]/80
  " />


  {/* =========================================
      CENTER GLOW
  ========================================== */}

  <div className="
    absolute
    left-1/2
    top-1/2
    -translate-x-1/2
    -translate-y-1/2
    w-[350px]
    h-[350px]
    sm:w-[500px]
    sm:h-[500px]
    rounded-full
    bg-[#F7D9E1]/10
    blur-[100px]
  " />


  {/* =========================================
      FLOATING HEARTS
  ========================================== */}

  <motion.div
    animate={{
      y: [0, -20, 0],
      opacity: [0.2, 0.6, 0.2],
      rotate: [0, 8, 0],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute
      top-[18%]
      left-[10%]
      text-[#F7D9E1]/50
      text-2xl
      sm:text-3xl
    "
  >
    ♡
  </motion.div>


  <motion.div
    animate={{
      y: [0, 20, 0],
      opacity: [0.2, 0.6, 0.2],
      rotate: [0, -8, 0],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1,
    }}
    className="
      absolute
      bottom-[18%]
      right-[10%]
      text-[#D8B06A]/60
      text-xl
      sm:text-2xl
    "
  >
    ✦
  </motion.div>


  {/* =========================================
      MAIN CONTENT
  ========================================== */}

  <motion.div
    initial={{ opacity: 0, scale: 0.92, y: 30 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{
      duration: 1.2,
      ease: "easeOut",
    }}
    className="
      relative
      z-10
      w-full
      max-w-3xl
      text-center
    "
  >

    {/* =========================================
        GLASS CARD
    ========================================== */}

    <div className="
      relative
      px-7
      sm:px-10
      md:px-16
      py-12
      sm:py-14
      md:py-16
      rounded-[2rem]
      bg-white/[0.08]
      backdrop-blur-md
      border
      border-white/20
      shadow-[0_30px_100px_rgba(0,0,0,0.35)]
      overflow-hidden
    ">

      {/* Card glow */}

      <div className="
        absolute
        -top-24
        left-1/2
        -translate-x-1/2
        w-64
        h-64
        rounded-full
        bg-[#C45A72]/20
        blur-[70px]
      " />


      {/* =========================================
          HEART
      ========================================== */}

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          relative
          text-5xl
          sm:text-6xl
          mb-7
        "
      >
        ❤️
      </motion.div>


      {/* =========================================
          DATE
      ========================================== */}

      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.1em" }}
        whileInView={{
          opacity: 1,
          letterSpacing: "0.4em",
        }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="
          uppercase
          text-[#F3D99A]
          text-[10px]
          sm:text-xs
          mb-7
        "
      >
        14 June 2019
      </motion.p>


      {/* Decorative line */}

      <div className="
        flex
        items-center
        justify-center
        gap-4
        mb-8
      ">

        <div className="w-12 h-[1px] bg-[#D8B06A]/60" />

        <span className="text-[#D8B06A] text-sm">
          ✦
        </span>

        <div className="w-12 h-[1px] bg-[#D8B06A]/60" />

      </div>


      {/* =========================================
          TITLE
      ========================================== */}

      <h2 className="
        font-serif
        text-5xl
        sm:text-6xl
        md:text-7xl
        lg:text-8xl
        leading-[0.95]
        text-white
        drop-shadow-lg
      ">
        Our first
        <br />

        <span className="
          italic
          text-[#F7D9E1]
        ">
          kiss.
        </span>
      </h2>


      {/* =========================================
          STORY
      ========================================== */}

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 1 }}
        className="
          mt-10
          text-[#F7D9E1]/90
          text-base
          sm:text-lg
          md:text-xl
          leading-8
          max-w-2xl
          mx-auto
        "
      >
        Maybe it was just a moment for the world.
        <br />

        <span className="text-white">
          But for me,
        </span>

        <br />

        it became one of those memories
        <br className="hidden sm:block" />

        I knew I'd never forget.
      </motion.p>


      {/* =========================================
          BOTTOM HEART
      ========================================== */}

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          delay: 1.2,
          duration: 0.6,
          type: "spring",
        }}
        className="mt-10"
      >

        <div className="
          inline-flex
          items-center
          justify-center
          w-12
          h-12
          rounded-full
          border
          border-[#D8B06A]/40
          text-[#F3D99A]
          text-lg
        ">
          ♡
        </div>

      </motion.div>

    </div>


    {/* =========================================
        SMALL CAPTION
    ========================================== */}

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 1.5 }}
      className="
        mt-7
        text-white/45
        text-[10px]
        sm:text-xs
        uppercase
        tracking-[0.35em]
      "
    >
      A moment I'll always remember
    </motion.p>

  </motion.div>


  {/* =========================================
      BOTTOM FADE
  ========================================== */}

  <div className="
    absolute
    bottom-0
    left-0
    right-0
    h-32
    bg-gradient-to-t
    from-[#18030D]/80
    to-transparent
  " />

</section>


     


      {/* =========================================
          TRANSITION
      ========================================== */}

      {/* =========================================
    ENDING — ONLY THE BEGINNING
========================================== */}

<section className="relative min-h-[55vh] overflow-hidden flex items-center justify-center px-5 py-16">

  {/* =========================================
      BACKGROUND IMAGE
  ========================================== */}

  <motion.div
    initial={{ scale: 1.05 }}
    whileInView={{ scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 2 }}
    className="absolute inset-0"
  >
    <img
      src="/memories/ending-memory.jpg"
      alt="Our memories"
      className="w-full h-full object-cover"
    />
  </motion.div>


  {/* =========================================
      IMAGE OVERLAY
  ========================================== */}

  <div className="
    absolute
    inset-0
    bg-[#4A102A]/45
  " />

  <div className="
    absolute
    inset-0
    bg-gradient-to-b
    from-[#4A102A]/30
    via-[#4A102A]/35
    to-[#4A102A]/65
  " />


  {/* Soft Glow */}

  <div className="
    absolute
    inset-0
    bg-[#F7D9E1]/10
    backdrop-blur-[1px]
  " />


  {/* =========================================
      FLOATING HEART
  ========================================== */}

  <motion.div
    animate={{
      y: [0, -10, 0],
      opacity: [0.4, 0.8, 0.4],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
    }}
    className="
      absolute
      top-[18%]
      left-[12%]
      text-white/60
      text-xl
      z-10
    "
  >
    ♡
  </motion.div>


  <motion.div
    animate={{
      y: [0, 10, 0],
      opacity: [0.3, 0.7, 0.3],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay: 1,
    }}
    className="
      absolute
      bottom-[18%]
      right-[12%]
      text-[#D8B06A]
      text-lg
      z-10
    "
  >
    ✦
  </motion.div>


  {/* =========================================
      MAIN CONTENT
  ========================================== */}

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="
      relative
      z-20
      w-full
      max-w-2xl
      text-center
    "
  >

    {/* =========================================
        SMALL GLASS CARD
    ========================================== */}

    <div className="
      px-6
      sm:px-8
      md:px-10
      py-8
      sm:py-10
      rounded-[1.8rem]
      bg-black/20
      backdrop-blur-md
      border
      border-white/20
      shadow-[0_20px_50px_rgba(0,0,0,0.25)]
    ">


      {/* Heart */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
        }}
        className="
          text-3xl
          mb-4
        "
      >
        ♡
      </motion.div>


      {/* Label */}

      <p className="
        text-[#F7D9E1]
        uppercase
        tracking-[0.4em]
        text-[9px]
        sm:text-[10px]
        mb-4
      ">
        And that...
      </p>


      {/* Heading */}

      <h2 className="
        font-serif
        text-3xl
        sm:text-4xl
        md:text-5xl
        text-white
        leading-tight
        drop-shadow-lg
      ">
        was only the{" "}
        <span className="
          italic
          text-[#F7D9E1]
        ">
          beginning.
        </span>
      </h2>


      {/* Decorative Line */}

      <div className="
        flex
        items-center
        justify-center
        gap-3
        my-5
      ">

        <div className="w-10 h-[1px] bg-[#D8B06A]" />

        <span className="text-[#D8B06A] text-xs">
          ✦
        </span>

        <div className="w-10 h-[1px] bg-[#D8B06A]" />

      </div>


      {/* Description */}

      <p className="
        text-white/80
        text-sm
        sm:text-base
        leading-7
        max-w-md
        mx-auto
      ">
        We had no idea how many memories
        <br className="hidden sm:block" />
        were waiting for us.
      </p>


      {/* =========================================
          BUTTON
      ========================================== */}

      <Link
        href="/memories"
        className="
          group
          inline-flex
          items-center
          gap-2
          mt-6
          px-6
          py-3
          rounded-full
          bg-white
          text-[#4A102A]
          text-xs
          sm:text-sm
          font-semibold
          shadow-xl
          transition-all
          duration-300
          hover:bg-[#F7D9E1]
          hover:-translate-y-1
          hover:shadow-2xl
        "
      >

        <span>
          Show Me Our Memories
        </span>

        <span className="
          transition-transform
          duration-300
          group-hover:translate-x-1
        ">
          →
        </span>

      </Link>

    </div>


    {/* =========================================
        BOTTOM CAPTION
    ========================================== */}

    <p className="
      mt-5
      text-white/50
      text-[9px]
      sm:text-[10px]
      uppercase
      tracking-[0.3em]
    ">
      To be continued... ♡
    </p>

  </motion.div>

</section>

    </main>
  );
}