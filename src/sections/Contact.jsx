import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Twitter, Dribbble } from "lucide-react";

function Marquee() {
  const skills = [
    "React",
    "JavaScript",
    "Node.js",
    "Figma",
    "PostgreSQL",
    "AWS",
    "Python",
    "Docker",
  ];

  return (
    <div className="overflow-hidden py-12 border-y border-border">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {[...Array(2)].map((_, j) => (
          <div key={j} className="flex items-center gap-8 mr-8">
            {skills.map((item, i) => (
              <span
                key={`${j}-${i}`}
                className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white/10"
              >
                {item}
                <span className="text-primary/30 mx-6">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const socials = [
  { name: "GitHub", href: "https://github.com/yourusername", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com/in/yourusername", icon: Linkedin },
  { name: "Twitter", href: "https://twitter.com/yourusername", icon: Twitter },
  { name: "Dribbble", href: "https://dribbble.com/yourusername", icon: Dribbble },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <Marquee />

      <section id="contact" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            ref={ref}
            className="text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-inter text-sm tracking-[0.3em] uppercase text-primary mb-6 block">
              Let&apos;s Connect
            </span>

            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 text-foreground leading-none">
              Have a Project
              <br />
              <span className="italic text-primary">In Mind?</span>
            </h2>

            <p className="font-inter text-muted-foreground max-w-md mx-auto mb-10 text-base leading-relaxed">
              I&apos;m always open to new opportunities and interesting
              collaborations. Let&apos;s create something amazing together.
            </p>

            <motion.a
              href="mailto:your@email.com"
              className="inline-block font-display text-lg md:text-xl tracking-wide border-b-2 border-primary pb-2 text-foreground hover:text-primary transition-colors duration-300"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              your@email.com
            </motion.a>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-12">
              {socials.map((social, i) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-slide-fill btn-slide-fill-coral group relative flex items-center gap-3 px-5 py-3 rounded-full border border-border bg-card/40 text-muted-foreground transition-all duration-300 hover:text-primary-foreground"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.1 + 0.4 }}
                    whileHover={{ y: -3 }}
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span className="font-inter text-sm">{social.name}</span>
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-display text-sm font-bold tracking-tight text-foreground">
            Portfolio<span className="text-primary">.</span>
          </span>

          <span className="font-inter text-xs text-muted-foreground">
            © 2026 Your Name. All rights reserved.
          </span>
        </div>
      </footer>
    </>
  );
}