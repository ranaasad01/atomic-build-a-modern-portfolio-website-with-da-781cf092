"use client";

import { motion } from "framer-motion";
import { MapPin, Coffee, Heart, Zap } from 'lucide-react';
import ScrollReveal from "@/components/ScrollReveal";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "50+", label: "Projects Shipped" },
  { value: "20+", label: "Happy Clients" },
  { value: "∞", label: "Cups of Coffee" },
];

const highlights = [
  { icon: MapPin, text: "Based in San Francisco, CA" },
  { icon: Coffee, text: "Coffee-driven developer" },
  { icon: Heart, text: "Open source contributor" },
  { icon: Zap, text: "Performance obsessed" },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Crafting Digital{" "}
            <span className="text-gradient">Experiences</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A passionate full-stack developer who loves turning complex problems into elegant solutions.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 rounded-2xl blur-xl" />
              <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
                <img
                  src="https://www.microsoft.com/en-us/garage/wp-content/uploads/2017/09/MyWorkspace_ScreenShot1.jpg"
                  alt="My workspace"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                {/* Floating card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute bottom-4 left-4 right-4 glass rounded-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      AC
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Alex Chen</div>
                      <div className="text-xs text-muted-foreground">Full-Stack Developer</div>
                    </div>
                    <div className="ml-auto flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-xs text-green-400 font-medium">Available</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-indigo-500/20 rounded-xl -z-10" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-violet-500/20 rounded-xl -z-10" />
            </div>
          </ScrollReveal>

          {/* Right: Content */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  I&apos;m a full-stack developer with over{" "}
                  <span className="text-foreground font-semibold">5 years of experience</span>{" "}
                  building scalable web applications. I specialize in React, Next.js, and Node.js ecosystems.
                </p>
                <p>
                  My journey started with a Computer Science degree from UC Berkeley, followed by roles at
                  startups and scale-ups where I shipped products used by millions of users. I care deeply
                  about{" "}
                  <span className="text-foreground font-medium">performance, accessibility, and developer experience</span>.
                </p>
                <p>
                  When I&apos;m not coding, you&apos;ll find me contributing to open source, writing technical
                  articles, or exploring the latest in AI and machine learning.
                </p>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-3">
                {highlights.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex gap-3 pt-2">
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold transition-colors"
                >
                  Get In Touch
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border hover:border-indigo-500/40 bg-muted/30 hover:bg-muted/50 text-sm font-semibold transition-colors"
                >
                  View Resume
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 text-center hover:border-indigo-500/30 transition-colors group">
                <div className="text-3xl font-bold text-gradient mb-1 group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
