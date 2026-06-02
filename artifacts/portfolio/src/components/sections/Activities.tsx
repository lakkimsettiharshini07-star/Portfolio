import { motion } from "framer-motion";
import { Users, Presentation, ShieldCheck } from "lucide-react";

export function Activities() {
  const activities = [
    {
      title: "Member of Student Placement Club (SPC)",
      org: "GLA University, Greater Noida",
      desc: "Actively contributing to placement initiatives, organizing sessions, and bridging the gap between students and opportunities.",
      icon: <Users className="w-8 h-8 text-primary" />,
      delay: 0.1
    },
    {
      title: "Promotional Representative",
      org: "Tagglabs @ India AI Impact Summit 2026",
      desc: "Engaged with participants and supported event outreach. Selected for a paid role due to exceptional communication and networking skills.",
      icon: <Presentation className="w-8 h-8 text-accent" />,
      delay: 0.2
    },
    {
      title: "Career Edge – Young Professional",
      org: "TCS iON",
      desc: "Completed certification focusing on essential professional skills including business etiquette, communication, and basic IT acumen.",
      icon: <ShieldCheck className="w-8 h-8 text-secondary" />,
      delay: 0.3
    }
  ];

  return (
    <section id="activities" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16 md:mb-24 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Beyond the Code</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Leadership, community building, and continuous learning outside the IDE.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: item.delay }}
              className="group"
            >
              <div className="h-full bg-card/60 backdrop-blur-md border border-border/60 hover:border-primary/40 rounded-3xl p-8 transition-all duration-300 hover:bg-card relative overflow-hidden flex flex-col">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-primary/10 transition-colors duration-500" />
                
                <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  {item.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm font-mono text-muted-foreground mb-4 uppercase tracking-wider">{item.org}</p>
                <p className="text-muted-foreground leading-relaxed mt-auto">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
