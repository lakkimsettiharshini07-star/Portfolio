import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  const socials = [
    { label: "Email", value: "lakkimsettiharshini07@gmail.com", href: "mailto:lakkimsettiharshini07@gmail.com", icon: <Mail className="w-5 h-5" /> },
    { label: "Phone", value: "8331986659", href: "tel:+918331986659", icon: <Phone className="w-5 h-5" /> },
    { label: "GitHub", value: "lakkimsettiharshini07-star", href: "https://github.com/lakkimsettiharshini07-star", icon: <Github className="w-5 h-5" /> },
    { label: "LinkedIn", value: "harshini-lakkamsetti", href: "https://www.linkedin.com/in/harshini-lakkamsetti-90948b375", icon: <Linkedin className="w-5 h-5" /> },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-0 right-0 h-[500px] bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 md:mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
            >
              Let's Build Something <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">Extraordinary</span> Together.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-3xl p-8 shadow-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-muted-foreground">Name</Label>
                    <Input 
                      id="name" 
                      placeholder="John Doe" 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      required
                      className="bg-background border-border focus-visible:ring-primary h-12 rounded-xl"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-muted-foreground">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="john@example.com" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                      className="bg-background border-border focus-visible:ring-primary h-12 rounded-xl"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-muted-foreground">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell me about your project..." 
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      required
                      className="bg-background border-border focus-visible:ring-primary min-h-[150px] resize-none rounded-xl"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting || isSuccess}
                    className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg transition-all group"
                  >
                    {isSuccess ? (
                      <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Sent Successfully</span>
                    ) : isSubmitting ? (
                      <span className="flex items-center gap-2">Sending... <div className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" /></span>
                    ) : (
                      <span className="flex items-center gap-2">Send Message <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              <div className="space-y-8">
                {socials.map((item, i) => (
                  <a 
                    key={i} 
                    href={item.href}
                    target={item.label === 'Email' || item.label === 'Phone' ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className="flex items-center gap-6 p-4 rounded-2xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-14 h-14 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/50 transition-all duration-300 group-hover:scale-110">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">{item.label}</h4>
                      <p className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
