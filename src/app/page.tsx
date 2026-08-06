"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  Armchair,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  Menu,
  MessageCircleMore,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { portfolioImages } from "@/config/portfolio";

const heroSlides = [
  // "/images/portfolio/residential-penthouse-1.jpg",
  // "/images/portfolio/commercial-hq-1.jpg",
  "/images/portfolio/bespoke-marble-1.jpg",
  "/images/portfolio/render1.jpeg",
  "/images/portfolio/render2.jpeg",
];

const testimonials = [
  {
    quote:
      "AD Interior transformed our penthouse into a statement of elegance. Every finish feels intentional.",
    name: "Amina Bello",
    role: "CEO, Aurelia Group",
  },
  {
    quote:
      "The process was seamless from concept to final styling. Their attention to detail is unmatched.",
    name: "David Mensah",
    role: "Managing Director, Meridian Capital",
  },
  {
    quote:
      "Our flagship showroom now feels premium, warm, and unforgettable. Clients notice immediately.",
    name: "Leila Haddad",
    role: "Brand Director, Maison Nove",
  },
];

const services = [
  {
    title: "Residential Design",
    description:
      "Elevated private living spaces blending comfort, architecture, and timeless style.",
    icon: Armchair,
  },
  {
    title: "Commercial Design",
    description:
      "High-performance environments for hospitality, retail, and modern corporate teams.",
    icon: Building2,
  },
  {
    title: "Bespoke Furniture",
    description:
      "Custom-crafted pieces in curated materials to complete your signature interior story.",
    icon: Sparkles,
  },
];

const processSteps = [
  "Consultation",
  "Concept Development",
  "Execution & Styling",
];

const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/adutwumwaa.xo/" },
  { name: "LinkedIn", href: "#" },
  { name: "Twitter", href: "#" },
];

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(portfolioImages.map((item) => item.category))],
    []
  );

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") {
      return portfolioImages;
    }
    return portfolioImages.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedImage =
    selectedImageIndex !== null ? filteredImages[selectedImageIndex] : null;

  return (
    <div className="bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#home" className="text-xl font-semibold tracking-[0.2em]">
            AD INTERIOR
          </a>
          <div className="hidden items-center gap-8 text-sm text-white/80 md:flex">
            {["home", "services", "portfolio", "about", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="capitalize transition-colors duration-300 hover:text-[#D4AF37]"
              >
                {item}
              </a>
            ))}
          </div>
          <Button
            size="icon"
            variant="ghost"
            className="text-white md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </nav>
        {mobileMenuOpen ? (
          <div className="border-t border-white/10 bg-black/90 px-6 py-4 md:hidden">
            <div className="flex flex-col gap-4 text-sm text-white/80">
              {["home", "services", "portfolio", "about", "contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  className="capitalize hover:text-[#D4AF37]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={heroSlides[heroIndex]}
              alt="Luxury interior hero"
              fill
              priority
              className="object-cover opacity-35 transition-opacity duration-700"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
          <div className="relative mx-auto grid min-h-[86vh] max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2 lg:px-10">
            <div className="space-y-7">
              <p className="text-sm tracking-[0.4em] text-[#D4AF37]">
                MODERN LUXURY INTERIORS
              </p>
              <h1 className="max-w-xl text-4xl leading-tight font-semibold md:text-6xl">
                We design spaces that feel timeless, bold, and deeply personal.
              </h1>
              <p className="max-w-xl text-lg text-white/75">
                From private residences to premium commercial destinations, AD
                Interior delivers elevated design language with craftsmanship at
                every detail.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  className="h-11 bg-[#D4AF37] px-7 text-black hover:bg-[#C5A880]"
                >
                  <a href="#contact">
                    Start Your Project <ArrowRight />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 border-white/30 bg-transparent px-7 text-white hover:bg-white/10"
                >
                  <a href="#portfolio">View Portfolio</a>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {heroSlides.map((slide) => (
                <div
                  key={slide}
                  className="relative h-44 overflow-hidden rounded-2xl border border-white/15"
                >
                  <Image
                    src={slide}
                    alt="Interior detail"
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm tracking-[0.3em] text-[#D4AF37]">
                SERVICES
              </p>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Signature Design Disciplines
              </h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40"
              >
                <service.icon className="mb-4 h-6 w-6 text-[#D4AF37]" />
                <h3 className="mb-3 text-xl font-medium">{service.title}</h3>
                <p className="text-white/70">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="portfolio"
          className="mx-auto max-w-7xl border-y border-white/10 px-6 py-24 lg:px-10"
        >
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-sm tracking-[0.3em] text-[#D4AF37]">
                PORTFOLIO
              </p>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Curated Project Showcase
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    activeCategory === category
                      ? "border-[#D4AF37] bg-[#D4AF37] text-black"
                      : "border-white/20 text-white/80 hover:border-[#D4AF37]/50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredImages.map((item, index) => (
              <button
                key={item.filename}
                type="button"
                onClick={() => setSelectedImageIndex(index)}
                className="group relative h-72 overflow-hidden rounded-2xl border border-white/10 text-left"
              >
                <Image
                  src={`/images/portfolio/${item.filename}`}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90" />
                <div className="absolute right-4 bottom-4 left-4">
                  <p className="text-xs tracking-[0.2em] text-[#D4AF37]">
                    {item.category}
                  </p>
                  <p className="text-lg font-medium">{item.title}</p>
                  <p className="text-sm text-white/70">{item.location}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <p className="mb-2 text-sm tracking-[0.3em] text-[#D4AF37]">PROCESS</p>
          <h2 className="mb-12 text-3xl font-semibold md:text-4xl">
            A refined journey from vision to reality
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <div key={step} className="relative rounded-2xl border border-white/10 p-6">
                <span className="mb-4 inline-block text-sm text-[#D4AF37]">
                  0{index + 1}
                </span>
                <h3 className="text-xl">{step}</h3>
                {index < processSteps.length - 1 ? (
                  <span className="mt-6 block h-px w-full bg-white/15 md:hidden" />
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <p className="mb-2 text-sm tracking-[0.3em] text-[#D4AF37]">
            TESTIMONIALS
          </p>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-12">
            <p className="text-2xl leading-relaxed md:text-3xl">
              “{testimonials[testimonialIndex].quote}”
            </p>
            <div className="mt-8 flex items-center justify-between">
              <div>
                <p className="font-medium">{testimonials[testimonialIndex].name}</p>
                <p className="text-sm text-white/65">
                  {testimonials[testimonialIndex].role}
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  size="icon"
                  variant="outline"
                  className="border-white/20 bg-transparent text-white hover:bg-white/10"
                  onClick={() =>
                    setTestimonialIndex(
                      (prev) => (prev - 1 + testimonials.length) % testimonials.length
                    )
                  }
                >
                  <ChevronLeft />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="border-white/20 bg-transparent text-white hover:bg-white/10"
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
                  }
                >
                  <ChevronRight />
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="mx-auto grid max-w-7xl gap-10 border-y border-white/10 px-6 py-24 lg:grid-cols-2 lg:px-10"
        >
          <div className="space-y-6">
            <p className="text-sm tracking-[0.3em] text-[#D4AF37]">ABOUT</p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Crafting modern interiors with a quiet luxury philosophy.
            </h2>
            <p className="text-white/75">
              AD Interior is a multidisciplinary design studio focused on
              intentional spaces where architecture, materials, and light work
              in harmony. We believe exceptional interiors are both beautiful
              and deeply functional.
            </p>
            <ul className="space-y-3 text-white/80">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#D4AF37]" /> 12+ years of
                premium design delivery.
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#D4AF37]" /> End-to-end
                project coordination and styling.
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#D4AF37]" /> Curated global
                sourcing and artisan partnerships.
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-56 overflow-hidden rounded-2xl border border-white/10 md:h-72">
              <Image
                src="/images/portfolio/residential-villa-1.jpg"
                alt="Editorial interior photo"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative mt-8 h-56 overflow-hidden rounded-2xl border border-white/10 md:h-72">
              <Image
                src="/images/portfolio/bespoke-marble-1.jpg"
                alt="Editorial interior lounge"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mb-10 grid gap-8 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm tracking-[0.3em] text-[#D4AF37]">CONTACT</p>
            <h2 className="mb-4 text-3xl font-semibold md:text-4xl">
              Let&apos;s design your next signature space.
            </h2>
            <p className="mb-8 max-w-xl text-white/70">
              Tell us about your project and our team will schedule a tailored
              consultation.
            </p>
            <div className="space-y-4 text-white/80">
              <p className="flex items-center gap-3">
                <Compass className="h-5 w-5 text-[#D4AF37]" />
                5th Circular Road, Cantonments
              </p>
              <p className="flex items-center gap-3">
                <Clock3 className="h-5 w-5 text-[#D4AF37]" />
                Mon - Sat, 9:00 AM - 6:00 PM
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#D4AF37]" />
                +233 59755 8440
              </p>
              <p className="flex items-center gap-3">
                <MessageCircleMore className="h-5 w-5 shrink-0 text-[#D4AF37]" />
                <span className="flex flex-wrap items-center gap-x-1">
                  {socialLinks.map((link, index) => (
                    <span key={link.name} className="inline-flex items-center">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-300 hover:text-[#D4AF37]"
                      >
                        {link.name}
                      </a>
                      {index < socialLinks.length - 1 ? (
                        <span className="mx-1 text-white/50">·</span>
                      ) : null}
                    </span>
                  ))}
                </span>
              </p>
            </div>
          </div>

          <form
            id="myForm"
            action="https://formspree.io/f/xaewnjkg"
            method="POST"
            className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37]"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37]"
            />
            <textarea
              name="message"
              placeholder="Project Details"
              required
              rows={5}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37]"
            />
            <Button className="h-11 w-full bg-[#D4AF37] text-black hover:bg-[#C5A880]">
              Send Inquiry
            </Button>
          </form>
        </div>
        <div className="border-t border-white/10 pt-6 text-sm text-white/50">
          © {new Date().getFullYear()} AD Interior. All rights reserved.
        </div>
      </footer>

      {selectedImage ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-6">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-black">
            <button
              type="button"
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-4 right-4 z-10 rounded-full border border-white/30 bg-black/60 p-2"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative h-[65vh] w-full">
              <Image
                src={`/images/portfolio/${selectedImage.filename}`}
                alt={selectedImage.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs tracking-[0.2em] text-[#D4AF37]">
                {selectedImage.category}
              </p>
              <p className="mt-1 text-xl font-medium">{selectedImage.title}</p>
              <p className="text-sm text-white/70">{selectedImage.location}</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
