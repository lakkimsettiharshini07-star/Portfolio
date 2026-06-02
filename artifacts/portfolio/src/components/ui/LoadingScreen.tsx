import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    })
    .to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      delay: 0.5,
      ease: "power3.in",
    })
    .to(containerRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: "expo.inOut",
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <div ref={textRef} className="opacity-0 translate-y-8 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full border-t-2 border-r-2 border-primary animate-spin" />
        <span className="text-2xl font-bold tracking-widest text-primary font-mono">
          LH // INIT
        </span>
      </div>
    </div>
  );
}
