import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Award, BookOpen } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const milestones = [
    {
      year: "2025 – 2029",
      title: "B.Tech CS Engineering (AI&ML)",
      institution: "GLA University, Greater Noida",
      score: "CPI: 8.65/10 (Semester 1)",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "text-primary border-primary",
      bg: "bg-primary/10"
    },
    {
      year: "2025",
      title: "Class XII",
      institution: "Board of Intermediate Education, Andhra Pradesh",
      score: "Score: 94%",
      icon: <Award className="w-6 h-6" />,
      color: "text-accent border-accent",
      bg: "bg-accent/10"
    },
    {
      year: "2023",
      title: "Class X",
      institution: "Board of Secondary Education, Andhra Pradesh",
      score: "Score: 96%",
      icon: <BookOpen className="w-6 h-6" />,
      color: "text-secondary border-secondary",
      bg: "bg-secondary/10"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 1,
          },
        }
      );

      // Animate items
      gsap.utils.toArray(".timeline-item").forEach((item: any, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: i % 2 === 0 ? 50 : -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" className="py-24 md:py-32 bg-background relative overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Academic Journey</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A consistent track record of excellence, building the foundation for complex engineering challenges.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 origin-top rounded-full">
            <div ref={lineRef} className="w-full h-full bg-gradient-to-b from-primary via-accent to-secondary origin-top" />
          </div>

          <div className="space-y-12 md:space-y-24">
            {milestones.map((item, i) => (
              <div key={i} className={`timeline-item relative flex items-center md:justify-between ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Center Node */}
                <div className={`absolute left-4 md:left-1/2 w-12 h-12 rounded-full border-4 bg-background z-10 -translate-x-1/2 flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110 ${item.color}`}>
                  {item.icon}
                </div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className={`p-6 md:p-8 rounded-2xl border border-border/50 bg-card hover:border-border transition-colors relative overflow-hidden group`}>
                    <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none -mr-16 -mt-16 ${item.bg}`} />
                    
                    <span className="font-mono text-sm tracking-wider text-muted-foreground mb-2 block">{item.year}</span>
                    <h3 className="text-xl md:text-2xl font-bold mb-1 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground mb-4">{item.institution}</p>
                    
                    <div className="inline-block px-4 py-2 rounded-lg bg-background/50 border border-border/50 text-sm font-medium">
                      {item.score}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
