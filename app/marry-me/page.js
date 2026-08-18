"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function MarryMePage() {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const moveNoButton = () => {
    const isMobile = window.innerWidth < 640;

    const maxX = isMobile ? 75 : 170;
    const maxY = isMobile ? 55 : 90;

    const randomX =
      Math.floor(Math.random() * (maxX * 2 + 1)) - maxX;

    const randomY =
      Math.floor(Math.random() * (maxY * 2 + 1)) - maxY;

    setNoPosition({
      x: randomX,
      y: randomY,
    });
  };

  /* =========================================================
      YES — SPECIAL FOREVER EXPERIENCE
  ========================================================= */

  if (accepted) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-[#210A16] text-white">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/dreams/yess.jpg')",
          }}
        />

        {/* Dreamy overlays */}
        <div className="absolute inset-0 bg-[#210A16]/65" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#210A16]/40 via-[#4A102A]/45 to-[#210A16]/90" />

        {/* Central glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C45A72]/20 blur-[120px]" />

        {/* Floating hearts */}
        <motion.span
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute left-[10%] top-[18%] text-2xl text-[#F7D9E1]"
        >
          ♡
        </motion.span>

        <motion.span
          animate={{
            y: [0, 15, 0],
            rotate: [0, 8, 0],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute right-[12%] top-[25%] text-lg text-[#D8B06A]"
        >
          ✦
        </motion.span>

        <motion.span
          animate={{
            y: [0, -15, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{ duration: 4.5, repeat: Infinity }}
          className="absolute bottom-[20%] left-[18%] text-xl text-[#F7D9E1]"
        >
          ♡
        </motion.span>

        <motion.span
          animate={{
            y: [0, 12, 0],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-[18%] right-[18%] text-xl text-[#D8B06A]"
        >
          ✦
        </motion.span>

        {/* =====================================================
            YES CONTENT
        ====================================================== */}

        <div className="relative z-10 flex min-h-screen items-center justify-center px-5 py-16">

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 35 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1 }}
            className="w-full max-w-xl text-center"
          >

            {/* Tiny label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[9px] uppercase tracking-[0.45em] text-[#D8B06A] sm:text-[10px]"
            >
              And just like that...
            </motion.p>

            {/* Heart */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                delay: 0.3,
                duration: 0.7,
                type: "spring",
              }}
              className="mx-auto mt-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#D8B06A]/40 bg-[#2A0D1A]/40 text-3xl shadow-[0_0_60px_rgba(216,176,106,0.18)] backdrop-blur-md"
            >
              ❤️
            </motion.div>

            {/* Main heading */}
            <h1 className="mt-8 font-serif text-5xl leading-[1.05] text-[#FFF8F3] sm:text-6xl md:text-7xl">
              You said
              <br />
              <span className="italic text-[#F7D9E1]">
                yes.
              </span>
            </h1>

            {/* Divider */}
            <div className="mx-auto my-7 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#D8B06A]/50" />
              <span className="text-xs text-[#D8B06A]">✦</span>
              <span className="h-px w-10 bg-[#D8B06A]/50" />
            </div>

            <p className="mx-auto max-w-md text-sm leading-7 text-[#F4E7EA]/90 sm:text-base">
              For a moment, forget everything else.
              <br />
              Just remember this one little moment.
            </p>

            {/* Emotional quote */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mx-auto mt-8 max-w-md"
            >
              <p className="font-serif text-2xl leading-relaxed text-[#F7D9E1] sm:text-3xl">
                "From all the memories we've made...
                <br />
                to all the ones still waiting."
              </p>
            </motion.div>

            <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-[#D8B06A]">
              this is where forever begins
            </p>

            {/* Little timeline */}
            <div className="mx-auto mt-10 flex max-w-sm items-center justify-center">

              <div className="text-center">
                <p className="font-serif text-xl text-[#F7D9E1]">
                  Then
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-wider text-white/40">
                  Our memories
                </p>
              </div>

              <div className="mx-5 h-px flex-1 bg-[#D8B06A]/30">
                <span className="relative left-1/2 -top-[3px] block h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#D8B06A]" />
              </div>

              <div className="text-center">
                <p className="font-serif text-xl text-[#F7D9E1]">
                  Now
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-wider text-white/40">
                  Our forever
                </p>
              </div>

            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">

              <button
                onClick={() => setShowLetter(true)}
                className="rounded-full border border-[#D8B06A]/50 bg-[#D8B06A] px-7 py-3.5 text-xs font-semibold text-[#2A0D1A] shadow-[0_10px_40px_rgba(216,176,106,0.2)] transition hover:scale-105 hover:bg-[#E6C17D]"
              >
                Read my little promise ♡
              </button>

              <Link
                href="/forever"
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-xs text-white/80 backdrop-blur-sm transition hover:bg-white/10"
              >
                Continue to forever →
              </Link>

            </div>

          </motion.div>
        </div>

        {/* =====================================================
            LETTER MODAL
        ====================================================== */}

        <AnimatePresence>
          {showLetter && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#16070D]/70 px-5 backdrop-blur-md"
              onClick={() => setShowLetter(false)}
            >

              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-md rounded-[2rem] bg-[#FFF8F3] px-7 py-10 text-center text-[#4A102A] shadow-2xl sm:px-10"
              >

                <button
                  onClick={() => setShowLetter(false)}
                  className="absolute right-5 top-4 text-lg text-[#6B555B]/50 hover:text-[#4A102A]"
                >
                  ×
                </button>

                <p className="text-[9px] uppercase tracking-[0.4em] text-[#C45A72]">
                  A promise
                </p>

                <div className="mx-auto my-5 text-2xl">
                  ♡
                </div>

                <p className="font-serif text-2xl leading-relaxed sm:text-3xl">
                  I can't promise that every day
                  will be perfect.
                </p>

                <p className="mt-5 text-sm leading-7 text-[#6B555B]">
                  But I can promise to keep choosing you.
                  To listen to you.
                  To laugh with you.
                  To stand beside you.
                  And to build the little life we've
                  dreamed about together.
                </p>

                <div className="my-7 h-px w-10 mx-auto bg-[#D8B06A]" />

                <p className="font-serif text-sm italic text-[black]">
                  "Whatever comes next,
                  let's face it together."
                </p>
                <p className="font-serif text-xl italic text-[#C45A72]">
                  "Kyuki ache logoke sath hamesha acha hi hota hai."
                </p>

                <p className="mt-5 text-xs uppercase tracking-[0.25em] text-[#D8B06A]">
                  Always yours ❤️
                </p>

              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>

      </main>
    );
  }

  /* =========================================================
      PROPOSAL PAGE
  ========================================================= */

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#210A16] text-white">

      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/dreams/proposal.jpg')",
        }}
      />

      {/* Cinematic overlay */}
      <div className="absolute inset-0 bg-[#210A16]/60" />

      <div className="absolute inset-0 bg-gradient-to-b from-[#210A16]/70 via-transparent to-[#210A16]/90" />

      {/* Soft center glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C45A72]/15 blur-[120px]" />

      {/* =====================================================
          DECORATIONS
      ====================================================== */}

      <motion.span
        animate={{
          y: [0, -15, 0],
          opacity: [0.2, 0.7, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute left-[8%] top-[18%] text-xl text-[#F7D9E1]"
      >
        ♡
      </motion.span>

      <motion.span
        animate={{
          y: [0, 12, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute right-[10%] top-[22%] text-sm text-[#D8B06A]"
      >
        ✦
      </motion.span>

      <motion.span
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
        }}
        className="absolute bottom-[18%] left-[12%] text-sm text-[#D8B06A]/60"
      >
        ✦
      </motion.span>

      <motion.span
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute bottom-[22%] right-[12%] text-xl text-[#F7D9E1]/60"
      >
        ♡
      </motion.span>

      {/* =====================================================
          MAIN
      ====================================================== */}

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="w-full max-w-xl text-center"
        >

          {/* Small editorial label */}

          <p className="text-[9px] uppercase tracking-[0.45em] text-[#D8B06A] sm:text-[10px]">
            A question I've been carrying in my heart
          </p>

          {/* Heart */}

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="mx-auto my-7 text-3xl"
          >
            ♡
          </motion.div>

          {/* Heading */}

          <h1 className="font-serif text-5xl leading-[1.02] text-[#FFF8F3] drop-shadow-[0_5px_25px_rgba(0,0,0,0.4)] sm:text-6xl md:text-7xl">

            Will you

            <br />

            <span className="italic text-[#F7D9E1]">
              marry me?
            </span>

          </h1>

          {/* Elegant divider */}

          <div className="mx-auto my-7 flex items-center justify-center gap-3">

            <span className="h-px w-8 bg-[#D8B06A]/50" />

            <span className="text-[10px] text-[#D8B06A]">
              ✦
            </span>

            <span className="h-px w-8 bg-[#D8B06A]/50" />

          </div>

          {/* Emotional copy */}

          <p className="mx-auto max-w-md text-sm leading-7 text-[#FFF8F3]/85 sm:text-base sm:leading-8">

            We've already shared so much.

            <br />

            The laughter.
            The late nights.
            The little adventures.

            <br />

            And somehow...

          </p>

          <p className="mt-5 font-serif text-xl italic text-[#F7D9E1] sm:text-2xl">
            I still want every tomorrow with you.
          </p>

          {/* =================================================
              BUTTONS
          ================================================== */}

          <div className="relative mx-auto mt-10 flex h-24 w-full max-w-xs items-center justify-center gap-4">

            {/* YES */}

            <motion.button
              whileHover={{
                scale: 1.08,
                boxShadow:
                  "0 15px 45px rgba(216,176,106,0.3)",
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={() => setAccepted(true)}
              className="relative z-20 rounded-full bg-[#D8B06A] px-8 py-3.5 text-xs font-semibold text-[#2A0D1A] shadow-[0_10px_35px_rgba(216,176,106,0.2)] transition hover:bg-[#E6C17D] sm:px-10 sm:text-sm"
            >
              YES, ALWAYS ❤️
            </motion.button>

            {/* NO */}

            <motion.button
              animate={{
                x: noPosition.x,
                y: noPosition.y,
              }}
              transition={{
                type: "spring",
                stiffness: 350,
                damping: 18,
              }}
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
              className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-xs text-white/60 backdrop-blur-sm transition hover:bg-white/10 sm:px-9 sm:text-sm"
            >
              Maybe...
            </motion.button>

          </div>

          {/* Bottom whisper */}

          <motion.p
            animate={{
              opacity: [0.25, 0.65, 0.25],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
            }}
            className="mt-5 text-[9px] uppercase tracking-[0.25em] text-white/40"
          >
            some questions are meant for the heart ♡
          </motion.p>

        </motion.div>

      </div>

    </main>
  );
}