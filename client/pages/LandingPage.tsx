import Layout from "@/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { useRef, useState } from "react";
import { Brain, Bookmark, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <Layout variant="landing">
      <Hero />
      <Features />
      <PaperStack />
      <About />
    </Layout>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--tw-gradient-stops))] from-brand/30 via-transparent to-transparent blur-2xl" />
      <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gradient-to-tr from-brand via-brand2 to-brand3 opacity-40 blur-3xl animate-float" />
      <div className="absolute -bottom-20 -left-20 h-[22rem] w-[22rem] rounded-full bg-gradient-to-tr from-brand3 via-brand2 to-brand opacity-30 blur-3xl animate-float-slow" />

      <div className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand via-brand2 to-brand3"
        >
          Knowlytic – Your AI-Powered Research Companion
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-foreground/80"
        >
          Fetch, organize, and simplify your research in seconds. Let AI do the searching so you focus on insights.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <Link to="/">
            <Button size="lg" className="bg-gradient-to-r from-brand to-brand3 text-white hover:opacity-90 hover:shadow-brandGlow scale-100 hover:scale-[1.02] transition-transform">
              Get Started
            </Button>
          </Link>
          <a href="#papers">
            <Button size="lg" variant="secondary" className="hover:shadow-brandGlow scale-100 hover:scale-[1.02] transition-transform">
              Try Demo
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      icon: <Brain className="h-6 w-6" />, title: "AI-Powered Research Engine", desc: "Searches the web and curates the most relevant sources for your prompt.",
    },
    {
      icon: <Sparkles className="h-6 w-6" />, title: "Readable Summaries in Points", desc: "Digest complex topics with clean, structured bullet points.",
    },
    {
      icon: <Bookmark className="h-6 w-6" />, title: "Save & Bookmark Insights", desc: "Keep important findings handy and revisit them anytime.",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />, title: "Trending Topic Suggestions", desc: "Discover what the world is researching right now.",
    },
  ];

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative rounded-2xl border border-border/70 bg-foreground/5 p-5 hover:border-brand/70 shadow-sm hover:shadow-brandGlow transition-all will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand/0 to-brand3/0 group-hover:from-brand/10 group-hover:to-brand3/10 transition-colors" />
              <div className="relative flex items-start gap-3">
                <div className="text-brand animate-pulse">{it.icon}</div>
                <div>
                  <h3 className="font-semibold">{it.title}</h3>
                  <p className="text-sm text-foreground/75 mt-1">{it.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PaperStack() {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pages = [
    "Smarter AI-driven Search",
    "Readable, Structured Insights",
    "Stay Ahead with Trending Topics",
    "Save & Collaborate Easily",
  ];

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const sectionHeightVh = pages.length * 140;
  const asideShift = isMobile ? 100 : 240; // slide-out distance

  const step = 1 / pages.length;
  const [segment, setSegment] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const s = Math.min(pages.length - 1, Math.max(0, Math.floor(v / step + 1e-6)));
    if (s !== segment) setSegment(s);
  });

  return (
    <section id="papers" className="relative" style={{ height: `calc(${sectionHeightVh}vh)` }}>
      <div className="sticky top-[15vh] z-10 mx-auto flex items-center justify-center" style={{ height: "70vh", width: "85vw" }} ref={containerRef}>
        <div className="relative h-full w-full" style={{ perspective: "1200px", transformStyle: "preserve-3d" }}>
          {pages.map((t, i) => {
            const dir = i % 2 === 0 ? -1 : 1;
            const baseX = 0;
            const baseY = 0;
            const baseScale = 1 - i * 0.02 - 0.02; // subtle depth scale
            const baseOpacity = Math.max(0.6, 0.9 - i * 0.08);

            const local = useTransform(scrollYProgress, [i * step, (i + 1) * step], [0, 1], { clamp: true });
            const eased = useSpring(local, { stiffness: 120, damping: 24 });

            // Top (current segment) slides aside
            const xTop = useTransform(eased, [0, 1], [0, dir * asideShift]);
            const yTop = useTransform(eased, [0, 1], [0, isMobile ? 8 : 16]);
            const sTop = useTransform(eased, [0, 1], [1, 0.96]);
            const oTop = useTransform(eased, [0, 1], [1, 0.85]);
            const zTop = useTransform(eased, [0, 1], [60, 0]);

            // Next paper enters to center
            const prevLocal = useTransform(scrollYProgress, [Math.max(0, (i - 1) * step), i * step], [0, 1], { clamp: true });
            const prevEased = useSpring(prevLocal, { stiffness: 120, damping: 24 });
            const xNext = useTransform(prevEased, [0, 1], [0, 0]);
            const yNext = useTransform(prevEased, [0, 1], [0, 0]);
            const sNext = useTransform(prevEased, [0, 1], [baseScale, 1]);
            const oNext = useTransform(prevEased, [0, 1], [baseOpacity, 1]);
            const zNext = useTransform(prevEased, [0, 1], [0, 40]);

            // Determine which transforms to apply
            const isTop = i === segment;
            const isNext = i === segment + 1;

            const x = isTop ? xTop : isNext ? xNext : baseX;
            const y = isTop ? yTop : isNext ? yNext : baseY;
            const scale = isTop ? sTop : isNext ? sNext : baseScale;
            const opacity = isTop ? oTop : isNext ? oNext : baseOpacity;
            const z = isTop ? zTop : isNext ? zNext : 0;

            return (
              <motion.div
                key={t}
                className="absolute inset-0 mx-auto flex h-full w-full items-center justify-center will-change-transform"
                style={{ zIndex: 50 - i }}
              >
                <motion.div
                  className="h-full w-full max-w-[1200px] rounded-2xl border bg-background/45 shadow-2xl backdrop-blur-xl border-brand/30 ring-1 ring-brand/20 transform-gpu"
                  style={{ x, y, scale, opacity, z }}
                  transition={{ ease: "easeInOut" }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-2xl">
                    <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-brand/10 via-transparent to-brand3/10" />
                    <div className={`absolute inset-0 grid place-items-center px-10 text-center ${isTop ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand via-brand2 to-brand3">
                        {`Page ${i + 1}: ${t}`}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm sm:text-base text-foreground/75">
                        Explore AI-generated insights presented as clean, structured knowledge.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="order-2 md:order-1"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Built for effortless research</h2>
          <p className="mt-4 text-foreground/80">
            Knowlytic is built for students, researchers, and professionals who want reliable insights without endless searching. We transform scattered data into structured knowledge.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="order-1 md:order-2 relative"
        >
          <div className="relative mx-auto h-64 w-64 sm:h-80 sm:w-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand via-brand2 to-brand3 opacity-60 blur-2xl animate-tilt" />
            <div className="absolute inset-6 rounded-3xl border border-brand/40 bg-background/60 backdrop-blur-md shadow-brandGlow" />
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand/30 via-transparent to-brand3/30 blur-xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
