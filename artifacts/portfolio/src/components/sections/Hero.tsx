import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ParticleField } from "../three/ParticleField";
import { WebGLErrorBoundary } from "../three/WebGLErrorBoundary";
import { motion } from "framer-motion";
import { Github, Linkedin, Download, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const titles = [
    "Web Developer",
    "AI/ML Enthusiast",
    "System Designer",
    "Problem Solver",
    "Creative Coder",
  ];
  
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const title = titles[currentTitleIndex];
    let typingSpeed = 100;

    if (isDeleting) {
      typingSpeed = 50;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === title) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
      } else {
        setDisplayText(
          title.substring(0, displayText.length + (isDeleting ? -1 : 1))
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitleIndex, titles]);

  const name = "Lakkamsetti Harshini";
  
  return (
    <section id="hero" className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <WebGLErrorBoundary fallback={<div className="w-full h-full bg-gradient-to-br from-[#050816] via-[#0B1026] to-[#121826]" />}>
          <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
            <ParticleField />
          </Canvas>
        </WebGLErrorBoundary>
      </div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/10 via-background/50 to-background pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex flex-col items-center"
        >
          <span className="text-primary font-mono tracking-widest uppercase text-sm mb-4">Hello, I'm</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground overflow-hidden flex flex-wrap justify-center">
            {name.split(" ").map((word, wordIndex) => (
              <span key={wordIndex} className="inline-flex mr-4 last:mr-0">
                {word.split("").map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.5 + wordIndex * 0.1 + charIndex * 0.03,
                      ease: [0.33, 1, 0.68, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="h-8 md:h-12 mb-10"
        >
          <h2 className="text-xl md:text-3xl font-light text-muted-foreground">
            A passionate <span className="text-accent font-medium">{displayText}</span>
            <span className="animate-pulse inline-block ml-1">|</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold" onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}>
            View Projects
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 border-border hover:bg-secondary/10 hover:text-secondary hover:border-secondary font-semibold" asChild>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <Download className="w-4 h-4 mr-2" /> Download Resume
            </a>
          </Button>
          <Button size="lg" variant="ghost" className="rounded-full px-8 font-semibold" onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}>
            <Mail className="w-4 h-4 mr-2" /> Contact Me
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="mt-12 flex gap-6"
        >
          <a href="https://github.com/lakkimsettiharshini07-star" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-white/5">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://www.linkedin.com/in/harshini-lakkamsetti-90948b375" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-white/5">
            <Linkedin className="w-6 h-6" />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground opacity-50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
