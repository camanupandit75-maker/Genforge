import Link from "next/link";
import Navbar from "@/components/Navbar";
import PricingCard from "@/components/PricingCard";
import AnimatedVideoPreview from "@/components/AnimatedVideoPreview";
import VideoShowcaseTicker from "@/components/VideoShowcaseTicker";
import { MODEL_SHOWCASE, PRICING_PACKS } from "@/lib/mock-data";
import {
  Flame,
  ArrowRight,
  ChevronDown,
  Pencil,
  Cpu,
  Clapperboard,
  Zap,
  Image as ImageIcon,
  Video,
  Mic,
} from "lucide-react";

const typeIcons: Record<string, React.ReactNode> = {
  Image: <ImageIcon size={16} />,
  Video: <Video size={16} />,
  Voice: <Mic size={16} />,
};

const qualityColors: Record<string, string> = {
  Good: "text-blue-400 bg-blue-400/10",
  Great: "text-emerald-400 bg-emerald-400/10",
  Excellent: "text-purple-400 bg-purple-400/10",
  Premium: "text-amber-400 bg-amber-400/10",
  Fast: "text-emerald-400",
  Medium: "text-yellow-400",
  Slow: "text-orange-400",
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 mb-6">
                <Zap size={14} className="text-accent" />
                <span className="text-sm text-text-secondary">Powered by Flux, Kling, Veo & more</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight leading-tight">
                Generate AI Videos from a{" "}
                <span className="text-accent">Single Prompt</span>
              </h1>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed max-w-lg">
                Type a topic. Pick a model. Get a finished video with voiceover, captions, and music.
                No extensions, no browser access, no risk.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-start gap-4">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors hover:scale-[1.02] active:scale-[0.98] transform"
                >
                  Start Creating — 50 Free Credits
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-muted transition-all"
                >
                  See How It Works
                  <ChevronDown size={16} />
                </a>
              </div>
            </div>

            {/* Right: Animated Video Preview */}
            <div className="animate-fade-in lg:pl-6">
              <div className="relative">
                <AnimatedVideoPreview size="lg" />
                {/* Floating stats around the preview */}
                <div className="absolute -bottom-4 -left-4 rounded-lg border border-border bg-card/90 backdrop-blur-sm px-3 py-2 animate-slide-up shadow-xl">
                  <p className="text-[10px] text-text-muted uppercase tracking-wider">Generated</p>
                  <p className="text-sm font-bold text-text-primary">12,847 videos</p>
                </div>
                <div className="absolute -top-3 -right-3 rounded-lg border border-border bg-card/90 backdrop-blur-sm px-3 py-2 animate-slide-up shadow-xl" style={{ animationDelay: "0.2s" }}>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider">Avg. time</p>
                  <p className="text-sm font-bold text-accent">2.4 min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Video Showcase Ticker */}
      <VideoShowcaseTicker />

      {/* How It Works */}
      <section id="how-it-works" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="text-3xl font-bold text-text-primary text-center">
            How It Works
          </h2>
          <p className="mt-3 text-text-secondary text-center">Three steps from idea to finished video</p>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: 1,
                icon: Pencil,
                title: "Describe Your Video",
                desc: "Type your topic and select a duration. GenForge handles everything else — you just describe the idea.",
              },
              {
                step: 2,
                icon: Cpu,
                title: "AI Writes the Script",
                desc: "Gemini creates a detailed scene-by-scene storyboard with narration, visual prompts, and camera directions.",
              },
              {
                step: 3,
                icon: Clapperboard,
                title: "Models Generate Everything",
                desc: "Flux, Kling, or Veo generate visuals. OpenAI creates voiceover. FFmpeg assembles the final video.",
              },
            ].map((item) => (
              <div key={item.step} className="relative rounded-xl border border-border bg-card p-6 hover:border-text-muted transition-all hover:-translate-y-1 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent mb-4 group-hover:bg-accent/20 transition-colors">
                  <item.icon size={20} />
                </div>
                <span className="absolute top-5 right-5 text-4xl font-bold text-text-muted/20">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Models Showcase */}
      <section id="models" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="text-3xl font-bold text-text-primary text-center">
            Powered by the Best AI Models
          </h2>
          <p className="mt-3 text-text-secondary text-center">
            Choose the perfect combination of quality, speed, and cost
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MODEL_SHOWCASE.map((model, idx) => (
              <div
                key={model.name}
                className="rounded-xl border border-border bg-card p-5 hover:border-text-muted transition-all hover:-translate-y-1"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-text-muted">{typeIcons[model.type]}</span>
                  <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
                    {model.type}
                  </span>
                </div>
                <h4 className="font-semibold text-text-primary">{model.name}</h4>
                <p className="mt-1 text-sm text-accent font-medium">{model.price}</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className={`text-xs ${qualityColors[model.speed] || "text-text-muted"}`}>
                    {model.speed}
                  </span>
                  <span className="text-xs text-text-muted">·</span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-medium ${qualityColors[model.quality] || "text-text-secondary bg-surface"
                      }`}
                  >
                    {model.quality}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="text-3xl font-bold text-text-primary text-center">
            Simple Credit Packs
          </h2>
          <p className="mt-3 text-text-secondary text-center">
            Buy credits once. Use them anytime. No subscriptions.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_PACKS.map((pack) => (
              <PricingCard key={pack.name} {...pack} />
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-text-muted">
            Credits never expire · GST included
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-orange-600">
                <Flame className="text-white" size={14} />
              </div>
              <span className="text-sm font-semibold text-text-primary">
                Gen<span className="text-accent">Forge</span>
              </span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/pricing" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                Pricing
              </Link>
              <Link href="/login" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                Login
              </Link>
              <Link href="/signup" className="text-sm text-text-muted hover:text-text-secondary transition-colors">
                Sign Up
              </Link>
            </div>
            <p className="text-xs text-text-muted">
              © 2026 GenForge · Built by Trutech
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
