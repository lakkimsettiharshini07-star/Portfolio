import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Github, ShoppingBag, TerminalSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [150, -150]);

  const projects = [
    {
      title: "Myntra Clone",
      category: "Frontend UI",
      description: "Recreated the Myntra homepage with responsive design, product sections, navigation bar, hover effects. A deep dive into complex UI layouts and CSS architectures.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/lakkimsettiharshini07-star/Myntra_clone",
      icon: <ShoppingBag className="w-10 h-10 text-primary mb-6" />,
      color: "from-primary/20 to-transparent",
      y: y1
    },
    {
      title: "E-Commerce System",
      category: "System Design",
      description: "Modular console-based e-commerce system with billing and order history tracking. Built from scratch focusing on memory management and structured logic.",
      tech: ["C Programming", "CLI", "Data Structures"],
      github: "https://github.com/lakkimsettiharshini07-star/Ecommerce_c/blob/main/project",
      icon: <TerminalSquare className="w-10 h-10 text-accent mb-6" />,
      color: "from-accent/20 to-transparent",
      y: y2
    }
  ];

  return (
    <section id="projects" className="py-24 md:py-32 bg-background relative" ref={containerRef}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-mono tracking-widest uppercase text-sm mb-4 block"
          >
            Selected Work
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold"
          >
            Featured Projects
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-20">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              style={{ y: project.y }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl -z-10 blur-xl pointer-events-none" style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
              
              <div className="h-full bg-card/40 backdrop-blur-sm border border-border rounded-3xl p-8 md:p-10 flex flex-col transition-all duration-300 hover:bg-card/60 hover:border-primary/50 relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${project.color} rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none transition-opacity duration-500 opacity-50 group-hover:opacity-100`} />
                
                {project.icon}
                
                <div className="mb-4">
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block">{project.category}</span>
                  <h3 className="text-2xl md:text-3xl font-bold">{project.title}</h3>
                </div>
                
                <p className="text-muted-foreground mb-8 flex-grow leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="px-3 py-1 bg-background rounded-full text-xs font-medium border border-border text-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/50">
                  <Button variant="default" className="rounded-full gap-2 bg-foreground text-background hover:bg-foreground/90" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" /> View Source
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
