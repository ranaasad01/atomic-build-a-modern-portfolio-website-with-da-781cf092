"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skillCategories, techStack } from "@/lib/data/skills";
import ScrollReveal from "@/components/ScrollReveal";

interface SkillBarProps {
  name: string;
  level: number;
  color: string;
  index: number;
}

function SkillBar({ name, level, color, index }: SkillBarProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const barStyle = isInView
    ? { width: level + "%" }
    : { width: "0%" };

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted-foreground font-mono">{level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: "0%" }}
          animate={barStyle}
          transition={{ duration: 1, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className={"h-full rounded-full bg-gradient-to-r " + color}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-4">
            Skills &amp; Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            My Technical{" "}
            <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A curated set of tools and technologies I use to build exceptional products.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, catIndex) => (
            <ScrollReveal key={category.title} delay={catIndex * 0.1}>
              <div className={"glass rounded-2xl p-6 h-full hover:border-indigo-500/30 transition-all duration-300"}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={"w-8 h-8 rounded-lg bg-gradient-to-br " + category.color + " flex items-center justify-center"}>
                    <span className="text-white text-xs font-bold">{category.title[0]}</span>
                  </div>
                  <h3 className="font-semibold text-lg">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={category.color}
                      index={skillIndex}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-6 text-muted-foreground">Also familiar with</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 rounded-full bg-muted/50 border border-border hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-400 text-sm font-medium transition-all cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
