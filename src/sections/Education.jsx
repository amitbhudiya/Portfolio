import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const education = [
  {
    degree: "M.Sc. Computer Science",
    school: "Stanford University",
    year: "2019 — 2021",
    description:
      "Focused on Human-Computer Interaction and Machine Learning. Thesis on adaptive interfaces for accessible web applications.",
    achievements: [
      "Dean's List — All Semesters",
      "Published 2 Research Papers",
      "Teaching Assistant — Web Systems",
    ],
  },
  {
    degree: "B.Sc. Software Engineering",
    school: "UC Berkeley",
    year: "2015 — 2019",
    description:
      "Strong foundation in algorithms, data structures, and systems design. Active member of the HackBerkeley community.",
    achievements: [
      "Magna Cum Laude",
      "Hackathon Winner x3",
      "ACM Student Chapter Lead",
    ],
  },
  {
    degree: "UX Design Certificate",
    school: "Google / Coursera",
    year: "2020",
    description:
      "Comprehensive program covering user research, wireframing, prototyping, and usability testing.",
    achievements: ["Completed with Honors", "Capstone: Health App Redesign"],
  },
];

function EducationCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="relative pl-8 md:pl-12 pb-12 last:pb-0 group"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="absolute left-0 top-2 bottom-0 w-px bg-border group-last:bg-transparent" />

      <motion.div
        className="absolute left-0 top-2 w-3 h-3 -translate-x-[5px] bg-primary rounded-full"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
      />

      <div className="bg-secondary/50 border border-border p-6 md:p-8 rounded-2xl hover:border-primary/30 transition-colors duration-300">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-2">
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">
              {item.degree}
            </h3>
            <p className="font-inter text-primary text-sm mt-1">{item.school}</p>
          </div>

          <span className="font-inter text-xs tracking-[0.2em] uppercase text-muted-foreground mt-2 md:mt-1">
            {item.year}
          </span>
        </div>

        <p className="font-inter text-muted-foreground text-sm leading-relaxed mb-4">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {item.achievements.map((ach) => (
            <span
              key={ach}
              className="font-inter text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full border border-border"
            >
              {ach}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function EducationSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-20 gap-6"
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="font-inter text-sm tracking-[0.3em] uppercase text-primary mb-4 block">
              Background
            </span>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-none">
              Education &<br />
              <span className="italic text-primary">Credentials</span>
            </h2>
          </div>

          <p className="font-inter text-muted-foreground max-w-sm text-sm leading-relaxed">
            A strong academic foundation combined with continuous learning in
            the ever-evolving tech landscape.
          </p>
        </motion.div>

        <div className="max-w-3xl">
          {education.map((item, index) => (
            <EducationCard key={item.degree} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}