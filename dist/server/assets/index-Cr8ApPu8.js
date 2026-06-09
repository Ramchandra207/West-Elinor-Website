import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Sparkles, ArrowRight, CheckCircle2, GraduationCap, Code2, Smartphone, Megaphone, Briefcase, Award, MapPin, Globe2, Users } from "lucide-react";
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "text-white shadow-[var(--shadow-brand)] hover:opacity-90 transition-opacity bg-[image:var(--gradient-brand)]"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsx(Comp, { className: cn(buttonVariants({ variant, size, className })), ref, ...props });
  }
);
Button.displayName = "Button";
const Card = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cn("rounded-xl border bg-card text-card-foreground shadow", className),
      ...props
    }
  )
);
Card.displayName = "Card";
const CardHeader = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("flex flex-col space-y-1.5 p-6", className), ...props })
);
CardHeader.displayName = "CardHeader";
const CardTitle = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cn("font-semibold leading-none tracking-tight", className),
      ...props
    }
  )
);
CardTitle.displayName = "CardTitle";
const CardDescription = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("text-sm text-muted-foreground", className), ...props })
);
CardDescription.displayName = "CardDescription";
const CardContent = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("p-6 pt-0", className), ...props })
);
CardContent.displayName = "CardContent";
const CardFooter = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { ref, className: cn("flex items-center p-6 pt-0", className), ...props })
);
CardFooter.displayName = "CardFooter";
const logo = "/assets/logo-BUSgpCi7.png";
const hero = "/assets/hero-DNczc2O4.jpg";
const servicesImg = "/assets/services-Bd-oCuDd.jpg";
const aboutImg = "/assets/about-B44QxwGr.jpg";
const nav = [{
  label: "Home",
  href: "#home"
}, {
  label: "About",
  href: "#about"
}, {
  label: "Solutions",
  href: "#solutions"
}, {
  label: "Services",
  href: "#services"
}, {
  label: "Showcase",
  href: "#showcase"
}, {
  label: "Contact",
  href: "#contact"
}];
const partners = ["Bridgestone", "Servion", "Unilever", "Ingram", "Marriott", "Packaging School", "Johnson & Johnson", "World Fuel"];
const solutions = [{
  icon: GraduationCap,
  title: "Learning & Development",
  desc: "Custom LMS platforms and engaging eLearning content tailored to your workforce."
}, {
  icon: Code2,
  title: "Web Application Development",
  desc: "Modern, scalable web apps built with React, Node.js, Laravel and more."
}, {
  icon: Smartphone,
  title: "Mobile App Development",
  desc: "Native iOS, Android and cross-platform apps that delight users."
}, {
  icon: Megaphone,
  title: "Digital Marketing",
  desc: "SEO, lead generation and growth strategies that move the needle."
}, {
  icon: Briefcase,
  title: "Business Technology",
  desc: "Enterprise solutions that streamline operations and drive ROI."
}, {
  icon: Sparkles,
  title: "AI & Automation",
  desc: "Intelligent workflows and AI-ready solutions for the modern enterprise."
}];
const showcase = [{
  title: "LMS Web Application",
  tag: "eLearning"
}, {
  title: "Safety Training Module",
  tag: "eLearning"
}, {
  title: "Sales Training Portal",
  tag: "eLearning"
}, {
  title: "Express / Node.js App",
  tag: "Web"
}, {
  title: "Laravel Web Application",
  tag: "Web"
}, {
  title: "Magento eCommerce",
  tag: "Web"
}, {
  title: "iOS Native Mobile App",
  tag: "Mobile"
}, {
  title: "Cross-Platform Mobile App",
  tag: "Mobile"
}, {
  title: "Roofing Company SEO",
  tag: "Digital"
}];
const stats = [{
  n: "12+",
  l: "Years in the Industry"
}, {
  n: "10+",
  l: "Countries Served"
}, {
  n: "200+",
  l: "Clients Across the Globe"
}, {
  n: "28+",
  l: "Fortune 500 Clients"
}, {
  n: "50+",
  l: "Digital Experts"
}];
const testimonials = [{
  name: "Arpita Bhattacharya",
  role: "L&D Manager, Ingram Micro",
  quote: "Excellent team. Contributes quality work which is always on time and to the expected standard. Great communicators — I look forward to many more projects."
}, {
  name: "Doug Dvorak",
  role: "Motivational Sales Speaker",
  quote: "They did a great job for us in a pinch and on very short notice. We'll be working with them on longer-term projects soon."
}, {
  name: "Sara Shumpert",
  role: "Director, The Packaging School",
  quote: "Proficient in English communication with a pool of talented designers and excellent E-Learning skill set. Highly recommend."
}];
function Index() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsx(TopBar, {}),
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsx(Hero, {}),
      /* @__PURE__ */ jsx(Partners, {}),
      /* @__PURE__ */ jsx(About, {}),
      /* @__PURE__ */ jsx(Solutions, {}),
      /* @__PURE__ */ jsx(Services, {}),
      /* @__PURE__ */ jsx(Showcase, {}),
      /* @__PURE__ */ jsx(Stats, {}),
      /* @__PURE__ */ jsx(Testimonials, {}),
      /* @__PURE__ */ jsx(Contact, {})
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function TopBar() {
  return /* @__PURE__ */ jsx("div", { className: "border-b border-border bg-secondary/40 text-sm", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-4 text-muted-foreground", children: [
      /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Phone, { className: "h-3.5 w-3.5" }),
        " +91-982-912-9549"
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Mail, { className: "h-3.5 w-3.5" }),
        " info@westelinor.com"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-muted-foreground", children: [
      /* @__PURE__ */ jsx("a", { href: "#", "aria-label": "Facebook", className: "hover:text-primary transition-colors", children: /* @__PURE__ */ jsx(Facebook, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsx("a", { href: "#", "aria-label": "Twitter", className: "hover:text-primary transition-colors", children: /* @__PURE__ */ jsx(Twitter, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsx("a", { href: "#", "aria-label": "Instagram", className: "hover:text-primary transition-colors", children: /* @__PURE__ */ jsx(Instagram, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsx("a", { href: "#", "aria-label": "LinkedIn", className: "hover:text-primary transition-colors", children: /* @__PURE__ */ jsx(Linkedin, { className: "h-4 w-4" }) })
    ] })
  ] }) });
}
function Header() {
  return /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto flex items-center justify-between gap-6 px-4 py-3", children: [
    /* @__PURE__ */ jsxs("a", { href: "#home", className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("img", { src: logo, alt: "West Elinor Technologies logo", width: 40, height: 40, className: "h-10 w-10" }),
      /* @__PURE__ */ jsxs("span", { className: "text-lg font-bold tracking-tight", children: [
        /* @__PURE__ */ jsx("span", { className: "bg-clip-text text-transparent", style: {
          backgroundImage: "var(--gradient-brand)"
        }, children: "WEST" }),
        " ",
        /* @__PURE__ */ jsx("span", { className: "text-foreground", children: "ELINOR" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("nav", { className: "hidden items-center gap-7 text-sm font-medium md:flex", children: nav.map((n) => /* @__PURE__ */ jsx("a", { href: n.href, className: "text-foreground/80 transition-colors hover:text-primary", children: n.label }, n.href)) }),
    /* @__PURE__ */ jsx(Button, { asChild: true, variant: "hero", size: "sm", className: "hidden sm:inline-flex", children: /* @__PURE__ */ jsx("a", { href: "#contact", children: "Get in Touch" }) })
  ] }) });
}
function Hero() {
  return /* @__PURE__ */ jsxs("section", { id: "home", className: "relative overflow-hidden", style: {
    background: "var(--gradient-hero)"
  }, children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-30 mix-blend-screen", style: {
      backgroundImage: "radial-gradient(circle at 20% 20%, oklch(0.7 0.25 330) 0%, transparent 50%), radial-gradient(circle at 80% 80%, oklch(0.7 0.22 220) 0%, transparent 50%)"
    } }),
    /* @__PURE__ */ jsxs("div", { className: "container relative mx-auto grid items-center gap-10 px-4 py-20 lg:grid-cols-2 lg:py-28", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-white", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "h-3.5 w-3.5" }),
          " AI-Ready IT Solutions"
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl", children: "Advanced AI-ready workforce training solutions to aid your business" }),
        /* @__PURE__ */ jsx("p", { className: "mt-5 max-w-xl text-lg text-white/85", children: "Capitalize on our proficiency. We deliver software, eLearning, mobile and digital marketing solutions that drive measurable business value." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsx(Button, { asChild: true, variant: "hero", size: "lg", children: /* @__PURE__ */ jsxs("a", { href: "#contact", children: [
            "Get in Touch ",
            /* @__PURE__ */ jsx(ArrowRight, { className: "ml-1 h-4 w-4" })
          ] }) }),
          /* @__PURE__ */ jsx(Button, { asChild: true, variant: "outline", size: "lg", className: "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white", children: /* @__PURE__ */ jsx("a", { href: "#services", children: "Explore Services" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute -inset-4 rounded-3xl opacity-60 blur-2xl", style: {
          background: "var(--gradient-brand)"
        } }),
        /* @__PURE__ */ jsx("img", { src: hero, alt: "AI-ready workforce training", width: 1536, height: 1024, className: "relative w-full rounded-2xl object-cover shadow-2xl" })
      ] })
    ] })
  ] });
}
function Partners() {
  return /* @__PURE__ */ jsx("section", { className: "border-b border-border bg-secondary/40 py-12", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxs("h2", { className: "text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground", children: [
      "They ",
      /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Trust Us" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8", children: partners.map((p) => /* @__PURE__ */ jsx("div", { className: "flex h-12 items-center justify-center rounded-md bg-background/60 px-3 text-center text-xs font-semibold text-muted-foreground shadow-sm", children: p }, p)) })
  ] }) });
}
function SectionHeading({
  kicker,
  title
}) {
  return /* @__PURE__ */ jsxs("div", { className: "mb-12 text-center", children: [
    /* @__PURE__ */ jsx("div", { className: "mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary", children: kicker }),
    /* @__PURE__ */ jsx("h2", { className: "text-3xl font-bold tracking-tight sm:text-4xl", children: title })
  ] });
}
function About() {
  return /* @__PURE__ */ jsx("section", { id: "about", className: "py-20", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute -inset-3 rounded-3xl opacity-40 blur-2xl", style: {
        background: "var(--gradient-brand)"
      } }),
      /* @__PURE__ */ jsx("img", { src: aboutImg, alt: "About West Elinor Technologies", width: 800, height: 600, loading: "lazy", className: "relative w-full rounded-2xl shadow-lg" })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("div", { className: "mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary", children: "About West Elinor Technologies" }),
      /* @__PURE__ */ jsx("h2", { className: "text-3xl font-bold tracking-tight sm:text-4xl", children: "Solutions that help companies leverage their performance" }),
      /* @__PURE__ */ jsx("p", { className: "mt-5 text-muted-foreground", children: "We are committed to driving business value across all industry verticals. Our craft improves execution, empowers change, and moves humanity ahead toward a superior life. West Elinor Technologies has a strong foothold and customer base across the United States, Canada, the Middle East, Africa, the United Kingdom and Asia Pacific." }),
      /* @__PURE__ */ jsx("ul", { className: "mt-6 grid gap-3 sm:grid-cols-2", children: ["Global delivery model", "Cross-functional experts", "Agile & scalable teams", "Quality-first approach"].map((f) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4 text-primary" }),
        " ",
        f
      ] }, f)) }),
      /* @__PURE__ */ jsx(Button, { asChild: true, variant: "hero", className: "mt-8", children: /* @__PURE__ */ jsxs("a", { href: "#contact", children: [
        "Work With Us ",
        /* @__PURE__ */ jsx(ArrowRight, { className: "ml-1 h-4 w-4" })
      ] }) })
    ] })
  ] }) });
}
function Solutions() {
  return /* @__PURE__ */ jsx("section", { id: "solutions", className: "py-20", style: {
    background: "var(--gradient-soft)"
  }, children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsx(SectionHeading, { kicker: "Our Solutions", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "What we ",
      /* @__PURE__ */ jsx("span", { className: "bg-clip-text text-transparent", style: {
        backgroundImage: "var(--gradient-brand)"
      }, children: "build" })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: solutions.map((s) => /* @__PURE__ */ jsxs(Card, { className: "group relative overflow-hidden border-border/60 p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-[var(--shadow-brand)]", style: {
        background: "var(--gradient-brand)"
      }, children: /* @__PURE__ */ jsx(s.icon, { className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold", children: s.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: s.desc })
    ] }, s.title)) })
  ] }) });
}
function Services() {
  return /* @__PURE__ */ jsx("section", { id: "services", className: "py-20", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxs("div", { className: "order-2 lg:order-1", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary", children: "Our Services" }),
      /* @__PURE__ */ jsx("h2", { className: "text-3xl font-bold tracking-tight sm:text-4xl", children: "End-to-end software & digital services" }),
      /* @__PURE__ */ jsx("p", { className: "mt-5 text-muted-foreground", children: "West Elinor Technologies is an IT solution provider offering a wide range of software development and value-added services — maintaining quality, efficiency and sensitivity in the most cost-effective way." }),
      /* @__PURE__ */ jsx("div", { className: "mt-6 grid gap-3 sm:grid-cols-2", children: ["Software Development", "E-Learning Development", "Mobile App Development", "Enterprise Apps", "SEO & Digital Marketing", "Lead Generation"].map((s) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4 text-primary" }),
        " ",
        s
      ] }, s)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "relative order-1 lg:order-2", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute -inset-3 rounded-3xl opacity-40 blur-2xl", style: {
        background: "var(--gradient-brand)"
      } }),
      /* @__PURE__ */ jsx("img", { src: servicesImg, alt: "Our services", width: 800, height: 600, loading: "lazy", className: "relative w-full rounded-2xl shadow-lg" })
    ] })
  ] }) });
}
function Showcase() {
  return /* @__PURE__ */ jsx("section", { id: "showcase", className: "py-20", style: {
    background: "var(--gradient-soft)"
  }, children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsx(SectionHeading, { kicker: "Showcase", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Selected ",
      /* @__PURE__ */ jsx("span", { className: "bg-clip-text text-transparent", style: {
        backgroundImage: "var(--gradient-brand)"
      }, children: "projects" })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: showcase.map((p) => /* @__PURE__ */ jsxs(Card, { className: "group overflow-hidden border-border/60 p-0 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]", children: [
      /* @__PURE__ */ jsxs("div", { className: "relative aspect-[16/10] overflow-hidden", style: {
        background: "var(--gradient-brand)"
      }, children: [
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-40", style: {
          backgroundImage: "radial-gradient(circle at 30% 30%, white 0%, transparent 50%)"
        } }),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground", children: p.tag })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-semibold", children: p.title }),
        /* @__PURE__ */ jsxs("a", { href: "#contact", className: "mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline", children: [
          "View project ",
          /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5" })
        ] })
      ] })
    ] }, p.title)) })
  ] }) });
}
function Stats() {
  return /* @__PURE__ */ jsx("section", { className: "relative overflow-hidden py-16 text-white", style: {
    background: "var(--gradient-hero)"
  }, children: /* @__PURE__ */ jsx("div", { className: "container mx-auto grid grid-cols-2 gap-8 px-4 md:grid-cols-5", children: stats.map((s) => /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
    /* @__PURE__ */ jsx("div", { className: "text-4xl font-bold sm:text-5xl", children: s.n }),
    /* @__PURE__ */ jsx("div", { className: "mt-2 text-sm text-white/80", children: s.l })
  ] }, s.l)) }) });
}
function Testimonials() {
  return /* @__PURE__ */ jsx("section", { className: "py-20", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsx(SectionHeading, { kicker: "What clients say", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Trusted by teams ",
      /* @__PURE__ */ jsx("span", { className: "bg-clip-text text-transparent", style: {
        backgroundImage: "var(--gradient-brand)"
      }, children: "worldwide" })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 md:grid-cols-3", children: testimonials.map((t) => /* @__PURE__ */ jsxs(Card, { className: "border-border/60 p-6", children: [
      /* @__PURE__ */ jsx(Award, { className: "h-6 w-6 text-primary" }),
      /* @__PURE__ */ jsxs("p", { className: "mt-4 text-sm leading-relaxed text-foreground/80", children: [
        '"',
        t.quote,
        '"'
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-5 border-t border-border pt-4", children: [
        /* @__PURE__ */ jsx("div", { className: "font-semibold", children: t.name }),
        /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: t.role })
      ] })
    ] }, t.name)) })
  ] }) });
}
function Contact() {
  return /* @__PURE__ */ jsx("section", { id: "contact", className: "py-20", style: {
    background: "var(--gradient-soft)"
  }, children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto grid gap-10 px-4 lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("div", { className: "mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary", children: "Contact Us" }),
      /* @__PURE__ */ jsx("h2", { className: "text-3xl font-bold tracking-tight sm:text-4xl", children: "Want to work with us?" }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground", children: "Tell us about your project — we'll get back within one business day." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 space-y-5 text-sm", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsx(MapPin, { className: "mt-0.5 h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "font-semibold", children: "Head Office" }),
            /* @__PURE__ */ jsx("div", { className: "text-muted-foreground", children: "5125 W. Oquendo Rd, Ste 12, Las Vegas, NV 89118, United States" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsx(Globe2, { className: "mt-0.5 h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "font-semibold", children: "Branch Office" }),
            /* @__PURE__ */ jsx("div", { className: "text-muted-foreground", children: "1017, Govindpuri, Kalkaji, New Delhi, India - 110019" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsx(Phone, { className: "mt-0.5 h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "font-semibold", children: "Call us" }),
            /* @__PURE__ */ jsx("div", { className: "text-muted-foreground", children: "+91-982-912-9549" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsx(Mail, { className: "mt-0.5 h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "font-semibold", children: "Email" }),
            /* @__PURE__ */ jsx("div", { className: "text-muted-foreground", children: "info@westelinor.com" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Card, { className: "border-border/60 p-6 shadow-[var(--shadow-card)]", children: /* @__PURE__ */ jsxs("form", { className: "space-y-4", onSubmit: (e) => e.preventDefault(), children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-sm font-medium", htmlFor: "name", children: "Your name" }),
        /* @__PURE__ */ jsx("input", { id: "name", type: "text", required: true, className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring", placeholder: "Jane Doe" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-sm font-medium", htmlFor: "email", children: "Your email" }),
        /* @__PURE__ */ jsx("input", { id: "email", type: "email", required: true, className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring", placeholder: "jane@company.com" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-sm font-medium", htmlFor: "msg", children: "Your message" }),
        /* @__PURE__ */ jsx("textarea", { id: "msg", rows: 5, required: true, className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring", placeholder: "Tell us about your project..." })
      ] }),
      /* @__PURE__ */ jsxs(Button, { type: "submit", variant: "hero", size: "lg", className: "w-full", children: [
        "Send Message ",
        /* @__PURE__ */ jsx(ArrowRight, { className: "ml-1 h-4 w-4" })
      ] })
    ] }) })
  ] }) });
}
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "border-t border-border bg-background py-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto grid gap-8 px-4 md:grid-cols-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("img", { src: logo, alt: "West Elinor Technologies logo", width: 32, height: 32, className: "h-8 w-8" }),
          /* @__PURE__ */ jsx("span", { className: "text-base font-bold", children: "WEST ELINOR" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "AI-ready IT solutions, eLearning and digital services for growing businesses worldwide." })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold", children: "Company" }),
        /* @__PURE__ */ jsx("ul", { className: "mt-3 space-y-2 text-sm text-muted-foreground", children: nav.slice(1).map((n) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: n.href, className: "hover:text-primary", children: n.label }) }, n.href)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold", children: "Services" }),
        /* @__PURE__ */ jsxs("ul", { className: "mt-3 space-y-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsx("li", { children: "eLearning" }),
          /* @__PURE__ */ jsx("li", { children: "Web Development" }),
          /* @__PURE__ */ jsx("li", { children: "Mobile Apps" }),
          /* @__PURE__ */ jsx("li", { children: "Digital Marketing" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold", children: "Get in touch" }),
        /* @__PURE__ */ jsxs("ul", { className: "mt-3 space-y-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Phone, { className: "h-3.5 w-3.5" }),
            " +91-982-912-9549"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Mail, { className: "h-3.5 w-3.5" }),
            " info@westelinor.com"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Users, { className: "h-3.5 w-3.5" }),
            " Las Vegas · New Delhi"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto mt-8 border-t border-border px-4 pt-6 text-center text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " West Elinor Technologies. All rights reserved."
    ] })
  ] });
}
export {
  Index as component
};
