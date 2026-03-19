import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  BadgeDollarSign,
  BarChart3,
  Briefcase,
  Building2,
  Car,
  CheckCircle2,
  ChevronRight,
  Clock,
  Facebook,
  Factory,
  Globe2,
  GraduationCap,
  Headphones,
  HeartPulse,
  Instagram,
  Lightbulb,
  Loader2,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  MousePointerClick,
  Phone,
  Rocket,
  Search,
  Send,
  Settings2,
  Share2,
  ShoppingCart,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

/* ─── Scroll reveal hook ─────────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.12 },
    );
    const elements = document.querySelectorAll(".reveal");
    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
}

/* ─── Animated counter hook ─────────────────────────────────── */
function useCounter(target: number, duration = 2000, started = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);
  return count;
}

/* ─── Floating particle component ────────────────────────────── */
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 6}s`,
    duration: `${4 + Math.random() * 6}s`,
    size: `${2 + Math.random() * 4}px`,
    opacity: 0.3 + Math.random() * 0.4,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            bottom: "-10px",
            width: p.size,
            height: p.size,
            background: `oklch(0.62 0.22 250 / ${p.opacity})`,
            animation: `float-up ${p.duration} ${p.delay} ease-in infinite`,
            boxShadow: "0 0 6px oklch(0.62 0.22 250 / 0.5)",
          }}
        />
      ))}
    </div>
  );
}

/* ─── Navbar ─────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Why Us", href: "#why-us" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-[0_2px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl">
        {/* Logo */}
        <button
          type="button"
          className="flex items-center gap-3 group"
          onClick={() => scrollTo("#home")}
          data-ocid="nav.link"
          aria-label="Sky Marketer Home"
        >
          <img
            src="/assets/uploads/IMG_5353-1.png"
            alt="Sky Marketer Logo"
            className="h-10 w-auto object-contain"
          />
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                type="button"
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-white/5 transition-all duration-200"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            className="btn-primary rounded-xl text-sm"
            onClick={() => scrollTo("#contact")}
            data-ocid="nav.primary_button"
          >
            Get Free Consultation
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg text-foreground hover:bg-white/5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-border/40">
          <ul className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-white/5 transition-all"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="pt-2">
              <Button
                className="btn-primary w-full rounded-xl"
                onClick={() => scrollTo("#contact")}
                data-ocid="nav.primary_button"
              >
                Get Free Consultation
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

/* ─── Hero Section ───────────────────────────────────────────── */
function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden section-darker noise-overlay"
    >
      {/* Grid background */}
      <div className="hero-grid absolute inset-0 pointer-events-none" />

      {/* Left radial glow — anchored behind headline */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none"
        style={{
          width: "60vw",
          height: "80vw",
          maxWidth: "700px",
          maxHeight: "900px",
          background:
            "radial-gradient(ellipse at 20% 50%, oklch(0.62 0.22 250 / 0.12) 0%, transparent 65%)",
        }}
      />
      {/* Right radial glow */}
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 pointer-events-none"
        style={{
          width: "50vw",
          height: "70vw",
          maxWidth: "600px",
          maxHeight: "800px",
          background:
            "radial-gradient(ellipse at 80% 50%, oklch(0.70 0.20 220 / 0.09) 0%, transparent 65%)",
        }}
      />

      {/* Floating particles */}
      <Particles />

      {/* Content — two-column on large screens */}
      <div className="container mx-auto px-4 max-w-7xl relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] gap-12 xl:gap-20 items-center">
          {/* LEFT: Headline + CTAs */}
          <div>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 text-sm font-semibold text-primary mb-8 reveal"
              aria-label="India's Premier Lead Generation &amp; Digital Marketing Agency, established 2019, Chikhli Maharashtra"
            >
              <span
                className="w-2 h-2 rounded-full bg-primary animate-pulse"
                aria-hidden="true"
              />
              India's Premier Lead Generation Agency · Est. 2019 · Chikhli, MH
            </div>

            {/* Headline — MUCH larger, decisive negative tracking */}
            <h1
              className="font-display font-black leading-[0.92] tracking-[-0.03em] reveal reveal-delay-1"
              style={{ fontSize: "clamp(3.2rem, 8vw, 7.5rem)" }}
            >
              <span className="block text-foreground">We Turn</span>
              <span className="block text-gradient">Strangers</span>
              <span className="block text-foreground">Into Your</span>
              <span className="block text-gradient-gold">Customers.</span>
            </h1>

            {/* Sub */}
            <p className="mt-7 text-lg sm:text-xl text-muted-foreground max-w-xl leading-[1.65] reveal reveal-delay-2">
              Sky Marketer is India's leading lead generation and digital
              marketing agency since 2019. From Real Estate to Healthcare,
              Education to eCommerce — we deliver qualified, conversion-ready
              leads for businesses across all 28 states.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10 reveal reveal-delay-3">
              <Button
                size="lg"
                className="btn-primary rounded-xl text-base px-8 h-13"
                onClick={() => scrollTo("#contact")}
                data-ocid="hero.primary_button"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="btn-outline-white rounded-xl text-base px-8 h-13"
                onClick={() => scrollTo("#services")}
                data-ocid="hero.secondary_button"
              >
                View Our Services
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 mt-10 reveal reveal-delay-4">
              {[
                { icon: CheckCircle2, label: "Pan-India Coverage" },
                { icon: CheckCircle2, label: "500+ Happy Clients" },
                { icon: CheckCircle2, label: "Guaranteed ROI" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <Icon className="h-4 w-4 text-primary flex-shrink-0" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Floating metrics panel — visible lg+ */}
          <div className="hidden lg:flex flex-col gap-4 reveal reveal-delay-2">
            {/* Central ring graphic */}
            <div className="relative flex items-center justify-center mb-2">
              <div
                className="w-44 h-44 rounded-full border border-primary/20 flex items-center justify-center"
                style={{ boxShadow: "0 0 60px oklch(0.62 0.22 250 / 0.15)" }}
              >
                <div
                  className="w-32 h-32 rounded-full border border-primary/30 flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.62 0.22 250 / 0.12) 0%, transparent 70%)",
                  }}
                >
                  <div className="text-center">
                    <div className="font-display font-black text-3xl text-gradient leading-none">
                      50K+
                    </div>
                    <div className="text-[11px] text-muted-foreground font-medium mt-1 uppercase tracking-widest">
                      Leads
                    </div>
                  </div>
                </div>
              </div>
              {/* Orbiting dot */}
              <div
                className="absolute w-3 h-3 rounded-full bg-primary"
                style={{
                  top: "8px",
                  right: "24px",
                  boxShadow: "0 0 12px oklch(0.62 0.22 250 / 0.8)",
                  animation: "pulse-ring 2.5s ease-in-out infinite",
                }}
              />
            </div>

            {/* Metric cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  value: "500+",
                  label: "Clients Served",
                  color: "oklch(0.62 0.22 250)",
                },
                {
                  value: "28",
                  label: "States Covered",
                  color: "oklch(0.70 0.20 220)",
                },
                {
                  value: "6+",
                  label: "Years Experience",
                  color: "oklch(0.78 0.16 70)",
                },
                {
                  value: "99%",
                  label: "Client Retention",
                  color: "oklch(0.65 0.18 140)",
                },
              ].map(({ value, label, color }) => (
                <div key={label} className="glass rounded-2xl p-4 text-center">
                  <div
                    className="font-display font-black text-2xl leading-none mb-1"
                    style={{ color }}
                  >
                    {value}
                  </div>
                  <div className="text-[11px] text-muted-foreground font-medium leading-tight">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* "Trusted by" strip */}
            <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["RS", "PM", "VP", "AK"].map((init) => (
                  <div
                    key={init}
                    className="w-7 h-7 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-[9px] font-bold text-primary"
                  >
                    {init}
                  </div>
                ))}
              </div>
              <div className="text-xs text-muted-foreground">
                <span className="text-foreground font-semibold">500+</span>{" "}
                businesses trust us pan-India
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
    </section>
  );
}

/* ─── Stats Bar ──────────────────────────────────────────────── */
function StatsBar() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const years = useCounter(6, 1500, started);
  const clients = useCounter(500, 2000, started);
  const leads = useCounter(50000, 2500, started);
  const states = useCounter(28, 1500, started);

  const stats = [
    { value: years, suffix: "+", label: "Years Experience", icon: Trophy },
    { value: clients, suffix: "+", label: "Clients Served", icon: Users },
    { value: leads, suffix: "+", label: "Leads Generated", icon: TrendingUp },
    { value: states, suffix: "", label: "States Covered", icon: MapPin },
  ];

  return (
    <div ref={ref} className="section-mid border-y border-border/30" id="stats">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, suffix, label, icon: Icon }, i) => (
            <div
              key={label}
              className={`flex flex-col items-center justify-center py-12 px-6 text-center group ${
                i < stats.length - 1
                  ? "border-b lg:border-b-0 lg:border-r border-border/20"
                  : ""
              } ${i % 2 === 0 && i < 2 ? "border-r border-border/20 lg:border-r-0" : ""}`}
            >
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="h-4.5 w-4.5 text-primary" />
              </div>
              <div
                className="font-display font-black text-gradient leading-none tracking-[-0.03em]"
                style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)" }}
              >
                {value.toLocaleString("en-IN")}
                {suffix}
              </div>
              <div className="mt-2 text-sm text-muted-foreground font-medium tracking-wide">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Services Section ───────────────────────────────────────── */
const services = [
  {
    icon: Target,
    title: "Lead Generation",
    desc: "Precision-targeted campaigns that deliver high-intent leads ready to convert. Our core specialty.",
    highlight: true,
    badge: "Core Service",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: "Build a powerful brand presence across Facebook, Instagram, and LinkedIn with engaging content.",
    highlight: false,
  },
  {
    icon: MousePointerClick,
    title: "Google Ads / PPC",
    desc: "Data-driven pay-per-click campaigns that maximize ROI and drive qualified traffic instantly.",
    highlight: false,
  },
  {
    icon: Megaphone,
    title: "Meta Ads",
    desc: "Facebook & Instagram ads engineered for reach, engagement, and measurable conversions.",
    highlight: false,
  },
  {
    icon: Search,
    title: "SEO & Content Marketing",
    desc: "Dominate search rankings with strategic SEO and compelling content that attracts organic leads.",
    highlight: false,
  },
  {
    icon: Globe2,
    title: "Website Development",
    desc: "High-performance, mobile-first websites designed to convert visitors into paying customers.",
    highlight: false,
  },
  {
    icon: Mail,
    title: "Email Marketing",
    desc: "Automated email sequences and newsletters that nurture leads through every stage of the funnel.",
    highlight: false,
  },
  {
    icon: Briefcase,
    title: "Business Consulting",
    desc: "Strategic digital marketing consulting to align your growth goals with winning market strategies.",
    highlight: false,
  },
];

function ServicesSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const featuredService = services[0];
  const otherServices = services.slice(1);

  return (
    <section
      id="services"
      className="py-24 section-dark relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.22 250 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.15em] mb-3 reveal">
            What We Do
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-foreground tracking-[-0.02em] reveal reveal-delay-1">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-base leading-relaxed reveal reveal-delay-2">
            End-to-end digital marketing solutions tailored to your business
            goals.
          </p>
        </div>

        {/* Featured + supporting grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* ── Featured Card: Lead Generation ─────────── */}
          <div
            className="service-card relative rounded-3xl p-8 lg:p-10 cursor-pointer reveal lg:col-span-1 lg:row-span-2 flex flex-col justify-between"
            style={{
              background:
                "linear-gradient(145deg, oklch(0.62 0.22 250 / 0.22), oklch(0.70 0.20 220 / 0.10))",
              border: "1px solid oklch(0.62 0.22 250 / 0.40)",
              boxShadow: "0 0 60px oklch(0.62 0.22 250 / 0.10)",
            }}
            data-ocid="services.item.1"
          >
            {/* Badge */}
            <div className="absolute top-6 right-6 px-3 py-1 rounded-full text-[11px] font-bold bg-primary text-primary-foreground tracking-widest uppercase">
              {featuredService.badge}
            </div>

            {/* Top content */}
            <div>
              <div
                className="service-icon w-16 h-16 rounded-2xl bg-primary/25 text-primary flex items-center justify-center mb-6"
                style={{ boxShadow: "0 0 30px oklch(0.62 0.22 250 / 0.25)" }}
              >
                <featuredService.icon className="h-8 w-8" />
              </div>
              <h3 className="font-display font-black text-2xl text-foreground mb-3 tracking-[-0.02em]">
                {featuredService.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {featuredService.desc}
              </p>
            </div>

            {/* Bottom: metric + CTA */}
            <div className="mt-8 pt-6 border-t border-primary/20">
              <div className="flex items-end justify-between mb-5">
                <div>
                  <div className="font-display font-black text-4xl text-gradient leading-none">
                    50,000+
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">
                    Leads Delivered to Clients
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display font-black text-2xl text-foreground leading-none">
                    500+
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">
                    Happy Businesses
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="w-full btn-primary rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2"
                data-ocid="services.primary_button"
              >
                Get Started with Lead Gen
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* ── Supporting cards: 7 services in 2-col ── */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherServices.map((s, i) => (
              <div
                key={s.title}
                className={`service-card bg-card rounded-2xl p-5 cursor-default reveal reveal-delay-${Math.min(i + 1, 6)}`}
                data-ocid={`services.item.${i + 2}`}
              >
                <div className="service-icon w-10 h-10 rounded-xl bg-secondary text-muted-foreground flex items-center justify-center mb-4">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-foreground mb-1.5">
                  {s.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── About / Why Choose Us ──────────────────────────────────── */
function AboutSection() {
  const whyUs = [
    {
      icon: MapPin,
      title: "Pan-India Reach",
      desc: "Operating across 28 states, we understand regional markets and deliver hyper-local targeting for maximum impact.",
    },
    {
      icon: BarChart3,
      title: "Proven ROI Focus",
      desc: "Every rupee you invest is tracked. We optimize campaigns relentlessly for the highest possible return.",
    },
    {
      icon: Trophy,
      title: "6+ Years of Expertise",
      desc: "Founded in 2019, we've helped 500+ businesses across India scale with consistent, quality leads.",
    },
    {
      icon: Headphones,
      title: "Dedicated Support Team",
      desc: "Your dedicated account manager is always available. No ticket queues — direct access to your team.",
    },
  ];

  return (
    <section id="about" className="py-24 section-mid relative overflow-hidden">
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.70 0.20 220 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: About copy */}
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-[0.15em] mb-3 reveal">
              About Sky Marketer
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-foreground leading-[0.94] tracking-[-0.03em] reveal reveal-delay-1">
              Chikhli-Born,
              <br />
              <span className="text-gradient">India-Wide</span> Impact.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed reveal reveal-delay-2">
              Since 2019, Sky Marketer has been on a mission to democratize
              digital growth for Indian businesses. Starting from Chikhli,
              Maharashtra, we've grown into a pan-India digital marketing
              powerhouse — helping startups, SMEs, and enterprises across India
              capture the high-quality leads they need to thrive.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed reveal reveal-delay-3">
              We specialize in{" "}
              <span className="text-foreground font-semibold">
                lead generation across India
              </span>{" "}
              — not just traffic, but qualified prospects who are ready to buy.
              Our data-driven Google Ads, Meta Ads, and SEO campaigns are
              optimized for your industry, ensuring the lowest cost-per-lead and
              the highest return on your marketing investment.
            </p>

            {/* Location badge */}
            <div className="mt-8 inline-flex items-center gap-3 px-5 py-3 glass rounded-2xl reveal reveal-delay-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">
                  Headquartered at
                </div>
                <div className="text-sm font-semibold text-foreground">
                  Chikhli, Maharashtra · Pan-India Services
                </div>
              </div>
            </div>
          </div>

          {/* Right: Why Us cards */}
          <div id="why-us">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyUs.map(({ icon: Icon, title, desc }, i) => (
                <div
                  key={title}
                  className="glass rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 reveal"
                  style={{ transitionDelay: `${0.1 * i}s` }}
                  data-ocid={`whyus.item.${i + 1}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-foreground mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Industries Section ─────────────────────────────────────── */
const industries = [
  { icon: Building2, label: "Real Estate", color: "0.62 0.22 250" },
  { icon: HeartPulse, label: "Healthcare", color: "0.60 0.20 15" },
  { icon: GraduationCap, label: "Education", color: "0.65 0.18 140" },
  { icon: BadgeDollarSign, label: "Finance", color: "0.78 0.16 70" },
  { icon: ShoppingCart, label: "eCommerce", color: "0.62 0.22 290" },
  { icon: UtensilsCrossed, label: "Restaurants", color: "0.68 0.20 35" },
  { icon: Factory, label: "Manufacturing", color: "0.55 0.12 220" },
  { icon: Car, label: "Automotive", color: "0.60 0.18 260" },
];

function IndustriesSection() {
  return (
    <section className="py-24 section-dark relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.15em] mb-3 reveal">
            Industries We Serve
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-foreground tracking-[-0.02em] reveal reveal-delay-1">
            We Grow <span className="text-gradient">Every</span> Industry
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-base reveal reveal-delay-2">
            Our lead generation expertise spans across India's most competitive
            verticals.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {industries.map(({ icon: Icon, label, color }, i) => (
            <div
              key={label}
              className={`industry-card rounded-2xl p-6 flex flex-col items-center gap-4 text-center bg-card cursor-default reveal reveal-delay-${Math.min(i + 1, 8)}`}
              data-ocid={`industries.item.${i + 1}`}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: `oklch(${color} / 0.15)` }}
              >
                <Icon
                  className="h-7 w-7"
                  style={{ color: `oklch(${color})` }}
                />
              </div>
              <span className="font-heading font-semibold text-sm text-foreground">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Process Section ────────────────────────────────────────── */
const processSteps = [
  {
    step: "01",
    icon: Lightbulb,
    title: "Discovery & Analysis",
    desc: "We deep-dive into your business, target audience, competitors, and market dynamics to uncover opportunities.",
  },
  {
    step: "02",
    icon: Rocket,
    title: "Strategy Building",
    desc: "We craft a customized multi-channel lead generation strategy aligned with your goals and budget.",
  },
  {
    step: "03",
    icon: Settings2,
    title: "Campaign Execution",
    desc: "Our team launches precision campaigns across the right platforms — Google, Meta, SEO, and more.",
  },
  {
    step: "04",
    icon: BarChart3,
    title: "Results & Optimization",
    desc: "We track every metric, analyze performance, and continuously optimize for better leads and lower costs.",
  },
];

function ProcessSection() {
  return (
    <section className="py-24 section-mid relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.15em] mb-3 reveal">
            Our Process
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-foreground tracking-[-0.02em] reveal reveal-delay-1">
            How We <span className="text-gradient">Deliver</span> Results
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map(({ step, icon: Icon, title, desc }, i) => (
              <div
                key={step}
                className={`relative flex flex-col items-center text-center reveal reveal-delay-${i + 1}`}
                data-ocid={`process.item.${i + 1}`}
              >
                {/* Step circle */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center glow-blue-sm">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-background border border-primary/40 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-primary">
                      {step}
                    </span>
                  </div>
                </div>
                <h3 className="font-heading font-bold text-base text-foreground mb-3">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ───────────────────────────────────────────── */
const testimonials = [
  {
    name: "Rajesh Sharma",
    city: "Mumbai, Maharashtra",
    business: "Real Estate Developer",
    rating: 5,
    text: "Sky Marketer transformed our lead pipeline completely. Within 3 months, we were getting 200+ qualified real estate leads per month. Our sales team is fully booked!",
    initials: "RS",
  },
  {
    name: "Priya Mehta",
    city: "Pune, Maharashtra",
    business: "Healthcare Clinic",
    rating: 5,
    text: "We struggled to reach new patients online before Sky Marketer. Their Google Ads campaigns drove 150% more appointment bookings in just 60 days. Absolutely worth every rupee.",
    initials: "PM",
  },
  {
    name: "Vikram Patel",
    city: "Ahmedabad, Gujarat",
    business: "Education Institute",
    rating: 5,
    text: "The quality of leads from Sky Marketer is unmatched. These are genuinely interested students who convert. Our enrollment rate improved by 85% compared to last year.",
    initials: "VP",
  },
];

function TestimonialsSection() {
  return (
    <section className="py-24 section-dark relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "60vw",
          height: "60vw",
          maxWidth: "700px",
          maxHeight: "700px",
          background:
            "radial-gradient(ellipse at center, oklch(0.62 0.22 250 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.15em] mb-3 reveal">
            Client Success Stories
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-foreground tracking-[-0.02em] reveal reveal-delay-1">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(
            ({ name, city, business, rating, text, initials }, i) => (
              <article
                key={name}
                className={`glass rounded-2xl p-7 flex flex-col gap-5 reveal reveal-delay-${i + 1}`}
                data-ocid={`testimonials.item.${i + 1}`}
                itemScope
                itemType="https://schema.org/Review"
              >
                {/* Stars */}
                <div
                  className="flex gap-1"
                  aria-label={`${rating} out of 5 stars`}
                  itemScope
                  itemType="https://schema.org/Rating"
                >
                  <meta itemProp="ratingValue" content={String(rating)} />
                  <meta itemProp="bestRating" content="5" />
                  {[1, 2, 3, 4, 5].slice(0, rating).map((n) => (
                    <Star
                      key={n}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p
                  className="text-sm text-muted-foreground leading-relaxed flex-1"
                  itemProp="reviewBody"
                >
                  &ldquo;{text}&rdquo;
                </p>
                <div
                  className="flex items-center gap-3 pt-2 border-t border-border/30"
                  itemProp="author"
                  itemScope
                  itemType="https://schema.org/Person"
                >
                  <div
                    className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs"
                    aria-hidden="true"
                  >
                    {initials}
                  </div>
                  <div>
                    <div
                      className="text-sm font-semibold text-foreground"
                      itemProp="name"
                    >
                      {name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {business} · {city}
                    </div>
                  </div>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact Section ────────────────────────────────────────── */
function ContactSection() {
  const { actor } = useActor();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    businessType: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (
        !formData.name ||
        !formData.phone ||
        !formData.email ||
        !formData.businessType
      ) {
        setError("Please fill in all required fields.");
        return;
      }
      if (!actor) {
        setError("Connection not ready. Please try again in a moment.");
        return;
      }
      setError("");
      setSubmitting(true);
      try {
        await actor.submitLead(
          formData.name,
          formData.phone,
          formData.email,
          formData.businessType,
          formData.message,
        );
        setSubmitted(true);
        toast.success("Message sent! We'll contact you within 24 hours.", {
          duration: 5000,
        });
        setFormData({
          name: "",
          phone: "",
          email: "",
          businessType: "",
          message: "",
        });
      } catch (err) {
        console.error(err);
        setError("Something went wrong. Please try again or call us directly.");
        toast.error("Failed to send message. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [formData, actor],
  );

  return (
    <section
      id="contact"
      className="py-24 section-mid relative overflow-hidden"
    >
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.22 250 / 0.07) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.15em] mb-3 reveal">
            Get In Touch
          </p>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-foreground tracking-[-0.02em] reveal reveal-delay-1">
            Let's <span className="text-gradient">Grow Together</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-base reveal reveal-delay-2">
            Tell us about your business and get a free consultation from our
            lead generation experts.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Info */}
          <div className="reveal">
            <h3 className="font-display font-bold text-2xl text-foreground mb-8">
              Contact Details
            </h3>

            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 7620787515",
                  href: "tel:+917620787515",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "SkyMarketer6@gmail.com",
                  href: "mailto:SkyMarketer6@gmail.com",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Chikhli, Maharashtra, India",
                  href: null,
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp",
                  value: "Chat on WhatsApp",
                  href: "https://wa.me/917620787515",
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1 font-medium uppercase tracking-wide">
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="text-foreground font-semibold hover:text-primary transition-colors"
                        data-ocid="contact.link"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-foreground font-semibold">
                        {value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Office hours */}
            <div className="mt-8 glass rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-4 w-4 text-primary" />
                <span className="font-semibold text-foreground text-sm">
                  Office Hours
                </span>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="text-foreground font-medium">
                    9:00 AM – 7:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-foreground font-medium">
                    10:00 AM – 5:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-muted-foreground">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Lead Form */}
          <div className="glass rounded-3xl p-8 reveal reveal-delay-2">
            <h3 className="font-display font-bold text-xl text-foreground mb-6">
              Free Consultation Request
            </h3>

            {submitted ? (
              <div
                className="flex flex-col items-center justify-center py-12 gap-4 text-center"
                data-ocid="contact.success_state"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-green-400" />
                </div>
                <h4 className="font-heading font-bold text-lg text-foreground">
                  Message Sent!
                </h4>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Thank you! Our team will reach out to you within 24 hours.
                </p>
                <Button
                  variant="outline"
                  className="btn-outline-white mt-2 rounded-xl"
                  onClick={() => setSubmitted(false)}
                  data-ocid="contact.secondary_button"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="name"
                      className="text-xs text-muted-foreground font-medium"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="Rahul Sharma"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      className="bg-secondary/50 border-border/60 focus:border-primary/60 rounded-xl"
                      required
                      data-ocid="contact.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="phone"
                      className="text-xs text-muted-foreground font-medium"
                    >
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="bg-secondary/50 border-border/60 focus:border-primary/60 rounded-xl"
                      required
                      data-ocid="contact.input"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="text-xs text-muted-foreground font-medium"
                  >
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    className="bg-secondary/50 border-border/60 focus:border-primary/60 rounded-xl"
                    required
                    data-ocid="contact.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="business"
                    className="text-xs text-muted-foreground font-medium"
                  >
                    Business Type <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.businessType}
                    onValueChange={(v) =>
                      setFormData((p) => ({ ...p, businessType: v }))
                    }
                    required
                  >
                    <SelectTrigger
                      id="business"
                      className="bg-secondary/50 border-border/60 focus:border-primary/60 rounded-xl"
                      data-ocid="contact.select"
                    >
                      <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "Real Estate",
                        "Healthcare",
                        "Education",
                        "Finance",
                        "eCommerce",
                        "Restaurant",
                        "Manufacturing",
                        "Other",
                      ].map((biz) => (
                        <SelectItem key={biz} value={biz}>
                          {biz}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="message"
                    className="text-xs text-muted-foreground font-medium"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your business and what you're looking to achieve..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    rows={4}
                    className="bg-secondary/50 border-border/60 focus:border-primary/60 rounded-xl resize-none"
                    data-ocid="contact.textarea"
                  />
                </div>

                {error && (
                  <div
                    className="text-sm text-destructive bg-destructive/10 rounded-xl px-4 py-3"
                    data-ocid="contact.error_state"
                  >
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  className="btn-primary w-full rounded-xl h-12 text-base font-semibold"
                  disabled={submitting}
                  data-ocid="contact.submit_button"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  We respond within 24 hours · No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────── */
function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="section-darker border-t border-border/40 pt-16 pb-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/uploads/IMG_5353-1.png"
                alt="Sky Marketer"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              India's trusted lead generation agency. Turning digital visibility
              into real business growth since 2019.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/917620787515"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#25D366]/15 flex items-center justify-center hover:bg-[#25D366]/25 transition-colors"
                aria-label="WhatsApp"
                data-ocid="footer.link"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-pink-500/15 flex items-center justify-center hover:bg-pink-500/25 transition-colors"
                aria-label="Instagram"
                data-ocid="footer.link"
              >
                <Instagram className="h-4 w-4 text-pink-400" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-blue-500/15 flex items-center justify-center hover:bg-blue-500/25 transition-colors"
                aria-label="Facebook"
                data-ocid="footer.link"
              >
                <Facebook className="h-4 w-4 text-blue-400" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-bold text-sm text-foreground mb-4 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#home" },
                { label: "Services", href: "#services" },
                { label: "About Us", href: "#about" },
                { label: "Why Choose Us", href: "#why-us" },
                { label: "Contact", href: "#contact" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => scrollTo(href)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 group"
                    data-ocid="footer.link"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-sm text-foreground mb-4 uppercase tracking-wide">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Lead Generation",
                "Social Media Marketing",
                "Google Ads / PPC",
                "Meta Ads",
                "SEO & Content Marketing",
                "Website Development",
              ].map((s) => (
                <li key={s}>
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-default flex items-center gap-1.5 group">
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-sm text-foreground mb-4 uppercase tracking-wide">
              Contact Us
            </h4>
            <address className="not-italic space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 text-primary mt-0.5 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm text-muted-foreground">
                  Chikhli, Maharashtra, India
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Phone
                  className="h-4 w-4 text-primary mt-0.5 flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:+917620787515"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-ocid="footer.link"
                  rel="noopener"
                >
                  +91 7620787515
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail
                  className="h-4 w-4 text-primary mt-0.5 flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:SkyMarketer6@gmail.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-ocid="footer.link"
                >
                  SkyMarketer6@gmail.com
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="hr-gradient mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>
            © 2019–{year} Sky Marketer. All rights reserved. · Chikhli,
            Maharashtra, India
          </span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ─── Floating WhatsApp Button ───────────────────────────────── */
function WhatsAppFAB() {
  return (
    <a
      href="https://wa.me/917620787515"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
      style={{
        background: "linear-gradient(135deg, #25D366, #128C7E)",
      }}
      aria-label="Chat on WhatsApp"
      data-ocid="whatsapp.button"
    >
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="white"
        className="w-7 h-7"
        aria-hidden="true"
        role="img"
      >
        <title>WhatsApp</title>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      {/* Tooltip */}
      <span className="absolute right-16 bg-card text-foreground text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg border border-border/40 pointer-events-none hidden group-hover:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}

/* ─── App Root ───────────────────────────────────────────────── */
export default function App() {
  useScrollReveal();

  return (
    <div
      className="min-h-screen bg-background text-foreground font-body"
      itemScope
      itemType="https://schema.org/WebPage"
    >
      <Toaster position="top-right" richColors />
      <Navbar />
      <main itemScope itemType="https://schema.org/MarketingAgency">
        <HeroSection />
        <StatsBar />
        <ServicesSection />
        <AboutSection />
        <IndustriesSection />
        <ProcessSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
