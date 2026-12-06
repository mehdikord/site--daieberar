"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import CircularText from "@/components/reactbits/CircularText";

const SRC = "/main/daie-video.mp4";
const POSTER = "/main/daie-video-poster.jpg";

type State = "idle" | "playing" | "paused" | "ended";

/**
 * Daei's own clip, framed in a tall Persian arch. Nothing loads past the poster
 * until the visitor taps play; it then plays with sound, tap again to pause.
 */
export function DaeiVideo() {
  const clipId = `arch-tall-${useId().replace(/:/g, "")}`;
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<State>("idle");
  const [muted, setMuted] = useState(false);
  const reduce = useReducedMotion();

  // Smooth progress line while playing (timeupdate only fires ~4×/s).
  useEffect(() => {
    if (state !== "playing") return;
    let raf = 0;
    const tick = () => {
      const v = video.current;
      if (v && bar.current && v.duration) {
        bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused || v.ended) {
      if (v.ended) v.currentTime = 0;
      v.play().catch(() => {
        // Autoplay with sound refused (rare after a tap): retry muted.
        v.muted = true;
        setMuted(true);
        void v.play();
      });
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const showCover = state !== "playing";
  const label =
    state === "idle"
      ? "پخش ویدیوی دایی برار"
      : state === "playing"
        ? "توقف ویدیو"
        : state === "ended"
          ? "پخش دوباره‌ی ویدیو"
          : "ادامه‌ی پخش ویدیو";

  return (
    <div className="relative mx-auto w-full max-w-[17.5rem] sm:max-w-[19rem] md:max-w-[21rem]">
      <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          {/* The site's taagh arch, re-proportioned for a 9:16 frame. */}
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M0,1 V0.27 C0,0.128 0.2,0.053 0.5,0 C0.8,0.053 1,0.128 1,0.27 V1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Soft saffron glow behind the arch */}
      <div
        aria-hidden
        className="absolute inset-x-[-18%] top-[12%] bottom-[-6%] rounded-full bg-saffron-500/20 blur-3xl"
      />

      <div className="relative">
      <div
        className="group relative aspect-[9/16] overflow-hidden bg-jangal-800"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <video
          ref={video}
          src={SRC}
          poster={POSTER}
          preload="none"
          playsInline
          className="absolute inset-0 size-full object-cover"
          onPlay={() => setState("playing")}
          onPause={(e) => !e.currentTarget.ended && setState("paused")}
          onEnded={() => {
            setState("ended");
            if (bar.current) bar.current.style.transform = "scaleX(1)";
          }}
        />

        {/* Cover: darkens the poster and holds the play control */}
        <AnimatePresence>
          {showCover && (
            <motion.div
              key="cover"
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-jangal-950/90 via-jangal-950/25 to-jangal-950/10"
            >
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative grid place-items-center">
                  {state === "idle" && !reduce && (
                    <span className="absolute size-20 animate-ping rounded-full bg-saffron-500/35 [animation-duration:2.2s]" />
                  )}
                  <CircularText
                    text="DAEI BARAR * WATCH * DAEI BARAR * WATCH * "
                    size={132}
                    fontSize={11}
                    color="#fafbf7"
                    spinDuration={18}
                    onHover="speedUp"
                  >
                    <span className="grid size-[4.5rem] place-items-center rounded-full bg-saffron-500 text-jangal-900 shadow-[0_12px_40px_-8px_rgb(242_168_29/0.8)] transition-transform duration-300 ease-out group-hover:scale-110">
                      {state === "ended" ? (
                        <RotateCcw className="size-7" />
                      ) : (
                        <Play className="size-7 translate-x-[2px] fill-current" />
                      )}
                    </span>
                  </CircularText>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Full-frame hit area: play / pause */}
        <button
          type="button"
          onClick={toggle}
          aria-label={label}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none"
        />

        {/* Playing: discreet pause hint on hover, progress line, sound toggle */}
        {state === "playing" && (
          <span aria-hidden className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
            <span className="grid size-14 place-items-center rounded-full bg-jangal-950/55 text-rice-50 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
              <Pause className="size-6 fill-current" />
            </span>
          </span>
        )}

        {state !== "idle" && (
          <>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "روشن کردن صدا" : "بی‌صدا کردن"}
              aria-pressed={muted}
              className="absolute bottom-5 left-4 z-20 grid size-10 place-items-center rounded-full bg-jangal-950/55 text-rice-50 backdrop-blur-sm transition-[background-color,transform] duration-150 hover:bg-jangal-950/75 active:scale-95"
            >
              {muted ? <VolumeX className="size-[18px]" /> : <Volume2 className="size-[18px]" />}
            </button>
            <span aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-1 bg-rice-50/15">
              <span
                ref={bar}
                className="absolute inset-0 origin-right scale-x-0 bg-saffron-500"
              />
            </span>
          </>
        )}
      </div>

      {/* Gold outline that follows the arch, offset outside it */}
      <svg
        aria-hidden
        viewBox="0 0 100 178"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-3 size-[calc(100%+1.5rem)]"
      >
        <path
          d="M0.5,178 V48 C0.5,23 27,9 50,0.6 C73,9 99.5,23 99.5,48 V178"
          fill="none"
          stroke="#f2a81d"
          strokeOpacity="0.55"
          strokeWidth="0.4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      </div>

      <div className="relative mt-7 flex items-center justify-center gap-3 text-center">
        <span aria-hidden className="h-px w-8 bg-saffron-500/50" />
        <p className="type-display text-xl text-rice-50 md:text-2xl">
          {state === "ended" ? "یه بار دیگه؟" : "دایی، از زبون خودش"}
        </p>
        <span aria-hidden className="h-px w-8 bg-saffron-500/50" />
      </div>
      <p className="relative mt-1 text-center text-xs text-rice-100/60">
        {state === "playing"
          ? "برای توقف، روی ویدیو بزنید"
          : state === "paused"
            ? "برای ادامه، روی ویدیو بزنید"
            : "۲۵ ثانیه · با صدا"}
      </p>
    </div>
  );
}
