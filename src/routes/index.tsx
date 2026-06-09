import { createFileRoute } from "@tanstack/react-router";
import {
  Phone, Mail, MapPin, ArrowRight, Code2, Smartphone, GraduationCap,
  Megaphone, Globe2, Users, Briefcase, Award, Linkedin, Facebook, Twitter, Instagram,
  CheckCircle2, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import logo from "@/assets/logo.png";
import hero from "@/assets/hero.jpg";
import solutionsImg from "@/assets/solutions.jpg";
import servicesImg from "@/assets/services.jpg";
import aboutImg from "@/assets/about.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "West Elinor Technologies — AI-Ready IT Solutions, eLearning & Digital Services" },
      { name: "description", content: "West Elinor Technologies delivers AI-ready workforce training, web & mobile app development, eLearning, and digital marketing solutions for businesses worldwide." },
      { property: "og:title", content: "West Elinor Technologies — AI-Ready IT Solutions" },
      { property: "og:description", content: "Driving business value with software, eLearning and digital marketing solutions across the globe." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#solutions" },
  { label: "Services", href: "#services" },
  { label: "Showcase", href: "#showcase" },
  { label: "Contact", href: "#contact" },
];

const partners = ["Bridgestone", "Servion", "Unilever", "Ingram", "Marriott", "Packaging School", "Johnson & Johnson", "World Fuel"];

const solutions = [
  { icon: GraduationCap, title: "Learning & Development", desc: "Custom LMS platforms and engaging eLearning content tailored to your workforce." },
  { icon: Code2, title: "Web Application Development", desc: "Modern, scalable web apps built with React, Node.js, Laravel and more." },
  { icon: Smartphone, title: "Mobile App Development", desc: "Native iOS, Android and cross-platform apps that delight users." },
  { icon: Megaphone, title: "Digital Marketing", desc: "SEO, lead generation and growth strategies that move the needle." },
  { icon: Briefcase, title: "Business Technology", desc: "Enterprise solutions that streamline operations and drive ROI." },
  { icon: Sparkles, title: "AI & Automation", desc: "Intelligent workflows and AI-ready solutions for the modern enterprise." },
];

const showcase = [
  { title: "LMS Web Application", tag: "eLearning" },
  { title: "Safety Training Module", tag: "eLearning" },
  { title: "Sales Training Portal", tag: "eLearning" },
  { title: "Express / Node.js App", tag: "Web" },
  { title: "Laravel Web Application", tag: "Web" },
  { title: "Magento eCommerce", tag: "Web" },
  { title: "iOS Native Mobile App", tag: "Mobile" },
  { title: "Cross-Platform Mobile App", tag: "Mobile" },
  { title: "Roofing Company SEO", tag: "Digital" },
];

const stats = [
  { n: "12+", l: "Years in the Industry" },
  { n: "10+", l: "Countries Served" },
  { n: "200+", l: "Clients Across the Globe" },
  { n: "28+", l: "Fortune 500 Clients" },
  { n: "50+", l: "Digital Experts" },
];

const testimonials = [
  { name: "Arpita Bhattacharya", role: "L&D Manager, Ingram Micro", quote: "Excellent team. Contributes quality work which is always on time and to the expected standard. Great communicators — I look forward to many more projects." },
  { name: "Doug Dvorak", role: "Motivational Sales Speaker", quote: "They did a great job for us in a pinch and on very short notice. We'll be working with them on longer-term projects soon." },
  { name: "Sara Shumpert", role: "Director, The Packaging School", quote: "Proficient in English communication with a pool of talented designers and excellent E-Learning skill set. Highly recommend." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Partners />
        <About />
        <Solutions />
        <Services />
        <Showcase />
        <Stats />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function TopBar() {
  return (
    <div className="border-b border-border bg-secondary/40 text-sm">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2">
        <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
          <span className="inline-flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> +91-982-912-9549</span>
          <span className="inline-flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> info@westelinor.com</span>
        </div>
        <div className="flex items-center gap-3 text-muted-foreground">
          <a href="#" aria-label="Facebook" className="hover:text-primary transition-colors"><Facebook className="h-4 w-4" /></a>
          <a href="#" aria-label="Twitter" className="hover:text-primary transition-colors"><Twitter className="h-4 w-4" /></a>
          <a href="#" aria-label="Instagram" className="hover:text-primary transition-colors"><Instagram className="h-4 w-4" /></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-primary transition-colors"><Linkedin className="h-4 w-4" /></a>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between gap-6 px-4 py-3">
        <a href="#home" className="flex items-center gap-2">
          <img src={logo} alt="West Elinor Technologies logo" width={40} height={40} className="h-10 w-10" />
          <span className="text-lg font-bold tracking-tight">
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-brand)" }}>WEST</span>{" "}
            <span className="text-foreground">ELINOR</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-foreground/80 transition-colors hover:text-primary">{n.label}</a>
          ))}
        </nav>
        <Button asChild variant="hero" size="sm" className="hidden sm:inline-flex">
          <a href="#contact">Get in Touch</a>
        </Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute inset-0 opacity-30 mix-blend-screen" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, oklch(0.7 0.25 330) 0%, transparent 50%), radial-gradient(circle at 80% 80%, oklch(0.7 0.22 220) 0%, transparent 50%)" }} />
      <div className="container relative mx-auto grid items-center gap-10 px-4 py-20 lg:grid-cols-2 lg:py-28">
        <div className="text-white">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> AI-Ready IT Solutions
          </div>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Advanced AI-ready workforce training solutions to aid your business
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            Capitalize on our proficiency. We deliver software, eLearning, mobile and digital marketing solutions that drive measurable business value.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg"><a href="#contact">Get in Touch <ArrowRight className="ml-1 h-4 w-4" /></a></Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white">
              <a href="#services">Explore Services</a>
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl opacity-60 blur-2xl" style={{ background: "var(--gradient-brand)" }} />
          <img src={hero} alt="AI-ready workforce training" width={1536} height={1024} className="relative w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="border-b border-border bg-secondary/40 py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          They <span className="text-primary">Trust Us</span>
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {partners.map((p) => (
            <div key={p} className="flex h-12 items-center justify-center rounded-md bg-background/60 px-3 text-center text-xs font-semibold text-muted-foreground shadow-sm">
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: React.ReactNode }) {
  return (
    <div className="mb-12 text-center">
      <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{kicker}</div>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-3 rounded-3xl opacity-40 blur-2xl" style={{ background: "var(--gradient-brand)" }} />
          <img src={aboutImg} alt="About West Elinor Technologies" width={800} height={600} loading="lazy" className="relative w-full rounded-2xl shadow-lg" />
        </div>
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">About West Elinor Technologies</div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Solutions that help companies leverage their performance</h2>
          <p className="mt-5 text-muted-foreground">
            We are committed to driving business value across all industry verticals. Our craft improves execution, empowers change, and moves humanity ahead toward a superior life. West Elinor Technologies has a strong foothold and customer base across the United States, Canada, the Middle East, Africa, the United Kingdom and Asia Pacific.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {["Global delivery model", "Cross-functional experts", "Agile & scalable teams", "Quality-first approach"].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> {f}</li>
            ))}
          </ul>
          <Button asChild variant="hero" className="mt-8"><a href="#contact">Work With Us <ArrowRight className="ml-1 h-4 w-4" /></a></Button>
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section id="solutions" className="py-20" style={{ background: "var(--gradient-soft)" }}>
      <div className="container mx-auto px-4">
        <SectionHeading kicker="Our Solutions" title={<>What we <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-brand)" }}>build</span></>} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <Card key={s.title} className="group relative overflow-hidden border-border/60 p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-[var(--shadow-brand)]" style={{ background: "var(--gradient-brand)" }}>
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Our Services</div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">End-to-end software & digital services</h2>
          <p className="mt-5 text-muted-foreground">
            West Elinor Technologies is an IT solution provider offering a wide range of software development and value-added services — maintaining quality, efficiency and sensitivity in the most cost-effective way.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Software Development", "E-Learning Development",
              "Mobile App Development", "Enterprise Apps",
              "SEO & Digital Marketing", "Lead Generation",
            ].map((s) => (
              <div key={s} className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-primary" /> {s}
              </div>
            ))}
          </div>
        </div>
        <div className="relative order-1 lg:order-2">
          <div className="absolute -inset-3 rounded-3xl opacity-40 blur-2xl" style={{ background: "var(--gradient-brand)" }} />
          <img src={servicesImg} alt="Our services" width={800} height={600} loading="lazy" className="relative w-full rounded-2xl shadow-lg" />
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="py-20" style={{ background: "var(--gradient-soft)" }}>
      <div className="container mx-auto px-4">
        <SectionHeading kicker="Showcase" title={<>Selected <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-brand)" }}>projects</span></>} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {showcase.map((p) => (
            <Card key={p.title} className="group overflow-hidden border-border/60 p-0 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] overflow-hidden" style={{ background: "var(--gradient-brand)" }}>
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, white 0%, transparent 50%)" }} />
                <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">{p.tag}</div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold">{p.title}</h3>
                <a href="#contact" className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline">View project <ArrowRight className="h-3.5 w-3.5" /></a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative overflow-hidden py-16 text-white" style={{ background: "var(--gradient-hero)" }}>
      <div className="container mx-auto grid grid-cols-2 gap-8 px-4 md:grid-cols-5">
        {stats.map((s) => (
          <div key={s.l} className="text-center">
            <div className="text-4xl font-bold sm:text-5xl">{s.n}</div>
            <div className="mt-2 text-sm text-white/80">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading kicker="What clients say" title={<>Trusted by teams <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-brand)" }}>worldwide</span></>} />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="border-border/60 p-6">
              <Award className="h-6 w-6 text-primary" />
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">"{t.quote}"</p>
              <div className="mt-5 border-t border-border pt-4">
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20" style={{ background: "var(--gradient-soft)" }}>
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2">
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contact Us</div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Want to work with us?</h2>
          <p className="mt-4 text-muted-foreground">Tell us about your project — we'll get back within one business day.</p>
          <div className="mt-8 space-y-5 text-sm">
            <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 text-primary" />
              <div><div className="font-semibold">Head Office</div><div className="text-muted-foreground">5125 W. Oquendo Rd, Ste 12, Las Vegas, NV 89118, United States</div></div>
            </div>
            <div className="flex items-start gap-3"><Globe2 className="mt-0.5 h-5 w-5 text-primary" />
              <div><div className="font-semibold">Branch Office</div><div className="text-muted-foreground">1017, Govindpuri, Kalkaji, New Delhi, India - 110019</div></div>
            </div>
            <div className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 text-primary" />
              <div><div className="font-semibold">Call us</div><div className="text-muted-foreground">+91-982-912-9549</div></div>
            </div>
            <div className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 text-primary" />
              <div><div className="font-semibold">Email</div><div className="text-muted-foreground">info@westelinor.com</div></div>
            </div>
          </div>
        </div>
        <Card className="border-border/60 p-6 shadow-[var(--shadow-card)]">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="text-sm font-medium" htmlFor="name">Your name</label>
              <input id="name" type="text" required className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Jane Doe" />
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="email">Your email</label>
              <input id="email" type="email" required className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="jane@company.com" />
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="msg">Your message</label>
              <textarea id="msg" rows={5} required className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Tell us about your project..." />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full">Send Message <ArrowRight className="ml-1 h-4 w-4" /></Button>
          </form>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="container mx-auto grid gap-8 px-4 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo} alt="West Elinor Technologies logo" width={32} height={32} className="h-8 w-8" />
            <span className="text-base font-bold">WEST ELINOR</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">AI-ready IT solutions, eLearning and digital services for growing businesses worldwide.</p>
        </div>
        <div>
          <div className="text-sm font-semibold">Company</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {nav.slice(1).map((n) => <li key={n.href}><a href={n.href} className="hover:text-primary">{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Services</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>eLearning</li><li>Web Development</li><li>Mobile Apps</li><li>Digital Marketing</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Get in touch</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> +91-982-912-9549</li>
            <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> info@westelinor.com</li>
            <li className="flex items-center gap-2"><Users className="h-3.5 w-3.5" /> Las Vegas · New Delhi</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-8 border-t border-border px-4 pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} West Elinor Technologies. All rights reserved.
      </div>
    </footer>
  );
}
