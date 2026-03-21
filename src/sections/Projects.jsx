import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Lumière — Interior Platform",
    category: "Full Stack",
    description:
      "A luxury interior design marketplace connecting designers with clients. Real-time 3D room previews and AI-powered recommendations.",
    tags: ["React", "Three.js", "Node.js", "PostgreSQL"],
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop",
    size: "large",
  },
  {
    title: "Neon Pulse — Creative Tool",
    category: "Creative Tech",
    description:
      "Generative art creation tool for digital artists with real-time collaboration features.",
    tags: ["JavaScript", "Canvas API", "WebSockets"],
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    size: "small",
  },
  {
    title: "Scarlet — Fashion E-Commerce",
    category: "E-Commerce",
    description:
      "High-end fashion platform with AR try-on features and personalized styling experiences.",
    tags: ["Next.js", "Stripe", "Tailwind", "AI"],
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
    size: "small",
  },
  {
    title: "Verdant — Sustainability Dashboard",
    category: "Analytics",
    description:
      "Environmental analytics platform tracking carbon footprints and sustainability metrics for enterprises.",
    tags: ["React", "D3.js", "Python", "AWS"],
    image:
      "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=1600&auto=format&fit=crop",
    size: "large",
  },
  {
    title: "Obsidian — Smart Home Hub",
    category: "IoT",
    description:
      "IoT dashboard for smart home automation with voice control and energy optimization features.",
    tags: ["React Native", "Node.js", "MQTT", "Docker"],
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1600&auto=format&fit=crop",
    size: "large",
  },
];

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className={`group relative rounded-2xl overflow-hidden bg-card border border-border/50 cursor-pointer ${
        project.size === "large" ? "md:col-span-2" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          project.size === "large" ? "aspect-[16/9]" : "aspect-[3/2]"
        }`}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
          <div className="flex items-center gap-2 text-primary font-inter font-semibold text-sm">
            <span>View Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3 gap-4">
          <div>
            <p className="text-xs font-inter font-medium text-primary tracking-wider uppercase mb-2">
              {project.category}
            </p>
            <h3 className="font-display text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {project.title}
            </h3>
          </div>

          <motion.div
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
            whileHover={{ scale: 1.1 }}
          >
            <ArrowUpRight className="w-4 h-4 text-foreground" />
          </motion.div>
        </div>

        <p className="font-inter text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-inter font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="work" className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-20 gap-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="font-inter text-sm tracking-[0.3em] uppercase text-primary mb-4 block">
              Portfolio
            </span>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-none">
              Featured
              <br />
              <span className="italic text-primary">Projects</span>
            </h2>
          </div>

          <p className="font-inter text-muted-foreground max-w-sm text-sm leading-relaxed">
            A selection of projects that blend design, development, and
            functionality into polished digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}