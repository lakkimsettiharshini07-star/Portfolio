import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Cpu, Layout, Terminal } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-stat",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".about-stats-container",
            start: "top 80%",
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const stats = [
    { label: "CPI", value: "8.65", suffix: "/10" },
    { label: "Projects", value: "2", suffix: "+" },
    { label: "Events", value: "1", suffix: "+" },
  ];

  const expertises = [
    { title: "HTML/CSS/JS", icon: <Layout className="w-6 h-6 text-primary" />, desc: "Responsive UIs" },
    { title: "Python", icon: <Terminal className="w-6 h-6 text-accent" />, desc: "Scripting & Data" },
    { title: "C", icon: <Code2 className="w-6 h-6 text-secondary" />, desc: "System Logic" },
    { title: "AI/ML", icon: <Cpu className="w-6 h-6 text-primary" />, desc: "Foundations" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative bg-background overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Engineering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Future.</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a first-year B.Tech CS (AI&ML) student at GLA University, driven by an insatiable curiosity for how things work. While early in my journey, I approach every line of code with the precision and ambition of a seasoned engineer. I build, I break, and I learn — turning complex problems into elegant digital experiences.
            </p>
          </motion.div>
        </div>

        <div className="about-stats-container flex flex-wrap gap-8 md:gap-16 mb-24 border-y border-border py-8">
          {stats.map((stat, i) => (
            <div key={i} className="about-stat flex flex-col">
              <span className="text-5xl font-bold font-mono tracking-tighter text-foreground">
                {stat.value}<span className="text-xl text-primary ml-1">{stat.suffix}</span>
              </span>
              <span className="text-sm uppercase tracking-wider text-muted-foreground mt-2">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertises.map((item, i) => (
            <TiltCard key={i} delay={i * 0.1}>
              <div className="h-full p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors flex flex-col justify-between group">
                <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] pointer-events-none" />
    </section>
  );
}

function TiltCard({ children, delay }: { children: React.ReactNode, delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    ref.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };
  
  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="h-full"
    >
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="h-full transition-transform duration-200 ease-out will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </div>
    </motion.div>
  );
}
