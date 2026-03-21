import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cards = [
  {
    image:
      "https://media.base44.com/images/public/69bdf9802d0aff11ed6cb91d/f1a6d30d7_generated_image.png",
    label: "The Developer",
    caption: "Crafting elegant code",
  },
  {
    image:
      "https://media.base44.com/images/public/69bdf9802d0aff11ed6cb91d/3e7b1d110_generated_image.png",
    label: "The Designer",
    caption: "Shaping visual stories",
  },
  {
    image:
      "https://media.base44.com/images/public/69bdf9802d0aff11ed6cb91d/582d133db_generated_image.png",
    label: "The Builder",
    caption: "Turning ideas into products",
  },
];

const stats = [
  { label: "Years Experience", value: "8+" },
  { label: "Projects Completed", value: "120+" },
  { label: "Happy Clients", value: "85+" },
];

function CardStack({ cards }) {
  const [active, setActive] = useState(0);

  const prev = () => setActive((p) => (p - 1 + cards.length) % cards.length);
  const next = () => setActive((p) => (p + 1) % cards.length);

  const getCardStyle = (index) => {
    const offset = (index - active + cards.length) % cards.length;

    if (offset === 0) {
      return { x: 0, y: 0, scale: 1, rotateZ: 0, rotateY: 0, zIndex: 30, opacity: 1 };
    }

    if (offset === 1) {
      return { x: 90, y: 24, scale: 0.88, rotateZ: 4, rotateY: -10, zIndex: 20, opacity: 0.7 };
    }

    return { x: -90, y: 40, scale: 0.78, rotateZ: -6, rotateY: 10, zIndex: 10, opacity: 0.45 };
  };

  return (
    <div className="relative w-full flex justify-center items-center" style={{ height: 500 }}>
      <div className="relative" style={{ width: 300, height: 400 }}>
        {cards.map((card, i) => {
          const style = getCardStyle(i);

          return (
            <motion.div
              key={i}
              animate={style}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                transformStyle: "preserve-3d",
              }}
              className="cursor-pointer"
              onClick={() => setActive(i)}
            >
              <div className="w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-card">
                <img src={card.image} alt={card.label} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-inter text-xs text-primary font-semibold tracking-widest uppercase mb-1">
                    {card.caption}
                  </p>
                  <h4 className="font-display text-2xl font-bold text-foreground">
                    {card.label}
                  </h4>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
          aria-label="Previous card"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex gap-2">
          {cards.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${
                i === active ? "w-6 h-2 bg-primary" : "w-2 h-2 bg-border"
              }`}
              aria-label={`Go to card ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
          aria-label="Next card"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <CardStack cards={cards} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <p className="text-primary font-inter font-medium text-sm tracking-[0.3em] uppercase mb-4">
              About Me
            </p>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
              Passion for creating{" "}
              <span className="italic text-primary">meaningful</span> design
            </h2>

            <p className="font-inter text-muted-foreground text-lg leading-relaxed mb-6">
              I&apos;m a creative developer with a deep passion for building digital
              experiences that are both beautiful and functional. With expertise
              spanning UI/UX design, front-end development, and brand identity,
              I bring ideas to life through clean code and thoughtful design.
            </p>

            <p className="font-inter text-muted-foreground leading-relaxed mb-10">
              Every project is an opportunity to push creative boundaries while
              maintaining a focus on usability and performance. I believe the
              best digital products are the ones that feel effortless to use.
            </p>

            <div className="flex flex-wrap gap-8 sm:gap-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                >
                  <p className="font-display text-3xl sm:text-4xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="font-inter text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}