import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Sphere } from "@react-three/drei";
import { WebGLErrorBoundary } from "../three/WebGLErrorBoundary";
import { motion } from "framer-motion";
import * as THREE from "three";

const SKILLS = [
  "HTML", "CSS", "JavaScript", "Python", "C", 
  "Figma", "VS Code", "AI/ML", "React", "Node.js"
];

function SkillNodes() {
  const groupRef = useRef<THREE.Group>(null);
  
  const nodes = useMemo(() => {
    return SKILLS.map((skill, i) => {
      const phi = Math.acos(-1 + (2 * i) / SKILLS.length);
      const theta = Math.sqrt(SKILLS.length * Math.PI) * phi;
      
      const r = 4;
      const x = r * Math.cos(theta) * Math.sin(phi);
      const y = r * Math.sin(theta) * Math.sin(phi);
      const z = r * Math.cos(phi);
      
      return { skill, position: new THREE.Vector3(x, y, z) };
    });
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <group key={i} position={node.position}>
          <Sphere args={[0.2, 16, 16]}>
            <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={2} toneMapped={false} />
          </Sphere>
          <Text
            position={[0, -0.5, 0]}
            fontSize={0.4}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {node.skill}
          </Text>
        </group>
      ))}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
    </group>
  );
}

export function Skills() {
  const categories = [
    {
      title: "Programming",
      items: ["HTML", "CSS", "JavaScript", "Python", "C"],
      color: "bg-primary"
    },
    {
      title: "Tools & Design",
      items: ["Figma", "VS Code", "Git", "GitHub"],
      color: "bg-accent"
    },
    {
      title: "Soft Skills",
      items: ["Communication", "Problem-Solving", "Creativity", "Attention to Detail"],
      color: "bg-secondary"
    }
  ];

  return (
    <section id="skills" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Technical Arsenal</h2>
          <p className="text-muted-foreground text-lg">The tools I use to bring ideas to life.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Skill Bars */}
          <div className="space-y-12">
            {categories.map((category, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <h3 className="text-xl font-semibold mb-6 border-b border-border pb-2">{category.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.items.map((skill, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + j * 0.05 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 rounded-full border border-border bg-card hover:border-primary/50 transition-colors text-sm font-medium"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* 3D Sphere */}
          <div className="h-[400px] md:h-[600px] w-full bg-card/20 rounded-3xl border border-border/50 relative overflow-hidden hidden lg:block">
            <div className="absolute inset-0 z-0">
              <WebGLErrorBoundary fallback={
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-card to-background">
                  <div className="flex flex-wrap gap-3 p-8 justify-center">
                    {["HTML","CSS","JS","Python","C","Figma","VS Code","AI/ML","React"].map(s => (
                      <span key={s} className="px-4 py-2 rounded-full border border-primary/50 text-primary text-sm font-mono animate-pulse">{s}</span>
                    ))}
                  </div>
                </div>
              }>
                <Canvas camera={{ position: [0, 0, 12], fov: 50 }}>
                  <OrbitControls enableZoom={false} autoRotate={false} />
                  <SkillNodes />
                </Canvas>
              </WebGLErrorBoundary>
            </div>
            <div className="absolute bottom-4 right-4 text-xs text-muted-foreground font-mono bg-background/50 px-3 py-1 rounded-full backdrop-blur-sm border border-border/50 z-10">
              Interactive Sphere — Drag to rotate
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
