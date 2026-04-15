"use client";

import { useEffect, useState } from "react";
import { AnimatedSphere } from "./animated-sphere";

const words = ["sovereign", "private", "on-premise", "yours"];

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => { setIsVisible(true); }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === "loading") return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) { setErrorMsg(data.error || "Something went wrong."); setStatus("error"); return; }
      setStatus("success");
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <section className="fixed inset-0 flex flex-col justify-center overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] lg:w-[800px] lg:h-[800px] opacity-40 pointer-events-none">
        <AnimatedSphere />
      </div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        {[...Array(8)].map((_, i) => (
          <div key={`h-${i}`} className="absolute h-px bg-foreground/10" style={{ top: `${12.5 * (i + 1)}%`, left: 0, right: 0 }} />
        ))}
        {[...Array(12)].map((_, i) => (
          <div key={`v-${i}`} className="absolute w-px bg-foreground/10" style={{ left: `${8.33 * (i + 1)}%`, top: 0, bottom: 0 }} />
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
        <div className={`mb-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground">
            <span className="w-8 h-px bg-foreground/30" />
            The Full Stack Sovereign AI Platform
          </span>
        </div>

        <div className="mb-10">
          <h1 className={`text-[clamp(3rem,10vw,8.5rem)] font-display leading-[0.9] tracking-tight transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="block">Intelligence</span>
            <span className="block">
              that&apos;s{" "}
              <span className="relative inline-block">
                <span key={wordIndex} className="inline-flex">
                  {words[wordIndex].split("").map((char, i) => (
                    <span key={`${wordIndex}-${i}`} className="inline-block animate-char-in" style={{ animationDelay: `${i * 50}ms` }}>{char}</span>
                  ))}
                </span>
                <span className="absolute -bottom-2 left-0 right-0 h-3 bg-foreground/10" />
              </span>
              .
            </span>
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end">
          <p className={`text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-xl transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Your data. Your models. Your infrastructure. Deploy full-stack AI entirely within your own environment — no cloud, no compromise.
          </p>

          <div id="waitlist" className={`transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            {status === "success" ? (
              <div className="flex items-center gap-3 text-foreground">
                <span className="w-5 h-5 rounded-full bg-foreground flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="font-sans text-base">You&apos;re on the list. Check your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2">
                <div className="flex items-center bg-muted/60 border border-foreground/10 rounded-2xl overflow-hidden backdrop-blur-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (status === "error") setStatus("idle"); }}
                    placeholder="Enter your email"
                    required
                    disabled={status === "loading"}
                    className="flex-1 bg-transparent px-5 h-14 text-base placeholder:text-muted-foreground/60 focus:outline-none font-sans disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="bg-foreground hover:bg-foreground/90 text-background px-6 h-10 rounded-xl mx-2 text-sm font-sans font-semibold transition-all shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? (
                      <span className="flex items-center gap-2">
                        <svg className="w-3 h-3 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Joining…
                      </span>
                    ) : "Join Waitlist"}
                  </button>
                </div>
                {status === "error" && <p className="text-xs text-red-500 font-mono pl-1">{errorMsg}</p>}
                <p className="text-xs text-muted-foreground/60 font-mono pl-1">No spam. Early access for sovereign AI pioneers.</p>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className={`absolute bottom-8 left-0 right-0 transition-all duration-700 delay-500 ${isVisible ? "opacity-100" : "opacity-0"}`}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {["On-premise", "Zero cloud dependency", "Full data sovereignty"].map((label, i) => (
              <span key={label} className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                {i > 0 && <span className="w-1 h-1 rounded-full bg-foreground/30" />}
                {label}
              </span>
            ))}
          </div>
          <span className="text-xs font-mono text-muted-foreground hidden md:block">friday.ai</span>
        </div>
      </div>
    </section>
  );
}
