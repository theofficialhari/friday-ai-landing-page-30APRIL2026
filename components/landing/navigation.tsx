"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Image from "next/image";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = manifestoOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [manifestoOpen]);

  return (
    <>
      <header
        className={`fixed z-50 transition-all duration-500 ${
          isScrolled ? "top-4 left-4 right-4" : "top-0 left-0 right-0"
        }`}
      >
        <nav
          className={`mx-auto transition-all duration-500 ${
            isScrolled
              ? "bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-2xl shadow-lg max-w-[1200px]"
              : "bg-transparent max-w-[1400px]"
          }`}
        >
          <div
            className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${
              isScrolled ? "h-14" : "h-20"
            }`}
          >
            {/* Logo */}
            <a href="#" className="flex items-center">
              <Image
                src="/logo-friday.png"
                alt="Friday"
                width={120}
                height={40}
                className={`object-contain transition-all duration-500 ${
                  isScrolled ? "h-8" : "h-11"
                }`}
                style={{ width: "auto" }}
                priority
              />
            </a>

            {/* Manifesto link */}
            <div className="hidden md:flex items-center">
              <button
                onClick={() => setManifestoOpen(true)}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 relative group"
              >
                Manifesto
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full" />
              </button>
            </div>

            {/* Join Waitlist CTA */}
            <div className="hidden md:flex items-center">
              <a
                href="#waitlist"
                className={`bg-foreground hover:bg-foreground/90 text-background rounded-full font-sans font-medium transition-all duration-500 flex items-center ${
                  isScrolled ? "px-4 h-8 text-xs" : "px-6 h-10 text-sm"
                }`}
              >
                Join Waitlist
              </a>
            </div>

            {/* Mobile */}
            <button
              onClick={() => setManifestoOpen(true)}
              className="md:hidden text-sm text-foreground/70 hover:text-foreground transition-colors"
            >
              Manifesto
            </button>
          </div>
        </nav>
      </header>

      {/* Manifesto overlay */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-700 ${
          manifestoOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "var(--background)" }}
      >
        <button
          onClick={() => setManifestoOpen(false)}
          className="absolute top-6 right-6 md:top-8 md:right-8 p-2 text-foreground/50 hover:text-foreground transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="h-full overflow-y-auto">
          <div className="max-w-3xl mx-auto px-6 pt-24 pb-32 lg:px-12 lg:pt-32">
            <div className={`mb-20 transition-all duration-700 delay-100 ${manifestoOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <span className="inline-flex items-center gap-3 text-xs font-mono text-muted-foreground mb-8">
                <span className="w-8 h-px bg-foreground/30" />
                Friday Manifesto
              </span>
              <h1 className="text-5xl lg:text-7xl font-display leading-[0.95] tracking-tight mb-6">
                Own Your<br />Intelligence.
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
                AI that answers to you — not to a cloud provider, not to a data center, not to anyone else.
              </p>
            </div>

            {[
              { index: "01", title: "Sovereignty is not optional.", body: "The cloud promised openness and delivered dependency. Your most valuable data — the kind that defines your competitive edge — lives behind your firewalls, inside your secure enclaves, within the trusted relationships you've spent years forging. Friday was built on a single conviction: that intelligence should belong to the people who create the data it learns from. No cloud lock-in. No surveillance by proxy. No fine print that trades your data for convenience. This is AI you own, on infrastructure you control, answering only to you." },
              { index: "02", title: "The future is a constellation, not a monolith.", body: "The race isn't won by the biggest model. It's won by the most precisely calibrated one. A single, bloated general-purpose model trained on everyone's data serves no one particularly well. The future of intelligence is distributed — a network of sovereign, specialized models that know their domain deeply, collaborate seamlessly, and continuously learn from the unique context only you can provide. Friday builds that constellation. One sovereign model, one breakthrough, one outcome at a time." },
              { index: "03", title: "The best AI is invisible.", body: "Great technology earns the right to disappear. It stops being a tool you use and becomes the way you work — ambient, frictionless, always present without ever demanding attention. Friday's intelligence operates at the edge of your workflows: inside your documents, your terminals, your decisions. When you stop noticing it, that's when you know it's working. Not magic. Infrastructure." },
              { index: "04", title: "Intelligence is earned, not rented.", body: "Every interaction, every workflow, every proprietary dataset you feed Friday makes it sharper — for you, not for a shared model that benefits your competitors equally. Real intelligence compounds. It learns your language, your domain, your judgment. You don't inherit someone else's training biases. You build a model that reflects your reality. That's not a product feature. That's a compounding strategic asset." },
              { index: "05", title: "We measure what matters.", body: "Friday's success is not measured in parameter counts, benchmark leaderboards, or monthly active users. It's measured in sovereign models deployed, proprietary workflows automated, and real outcomes delivered for the people who trust us with their intelligence. We're not here to be the biggest AI company. We're here to build the infrastructure that makes your intelligence genuinely yours — and genuinely unstoppable." },
            ].map((s, i) => (
              <div
                key={s.index}
                className={`mb-16 border-t border-foreground/10 pt-12 transition-all duration-700 ${manifestoOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: manifestoOpen ? `${200 + i * 100}ms` : "0ms" }}
              >
                <div className="flex items-start gap-8">
                  <span className="font-mono text-xs text-muted-foreground pt-1.5 shrink-0 w-8">{s.index}</span>
                  <div>
                    <h2 className="text-2xl lg:text-3xl font-display mb-5 leading-tight">{s.title}</h2>
                    <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">{s.body}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className={`mt-24 border-t border-foreground/10 pt-16 transition-all duration-700 delay-700 ${manifestoOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <p className="text-3xl lg:text-5xl font-display leading-[1.1] tracking-tight mb-12">
                Own your intelligence.<br />Scale your impact.<br />Control your future.
              </p>
              <a
                href="#waitlist"
                onClick={() => setManifestoOpen(false)}
                className="inline-flex items-center gap-3 bg-foreground text-background px-8 h-14 rounded-full text-base font-sans font-medium hover:bg-foreground/90 transition-colors"
              >
                Join the waitlist
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
