"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight, SkipForward } from "lucide-react";

const slides = [
  {
    eyebrow: "Das Problem",
    title: "Zwischen zwei Therapie-Terminen\nverpufft der Fortschritt.",
    body:
      "A4-Ausdrucke verstauben. Consumer-Fitness-Apps pushen Körperoptik statt Gesundheit. Der Physio sieht erst beim nächsten Termin, dass es nicht lief.",
    accent: "text-sky-700",
    bg: "from-sky-50 to-white",
  },
  {
    eyebrow: "Koaly ist …",
    title: "Das Werkzeug,\ndas dein Therapeut dir mitgibt.",
    body:
      "Eingerichtet in der Praxis. Auf gesunde Fitness ausgelegt, nicht auf Körperoptik. Jeden Tag 30 Sekunden Check-in. Dein Therapeut sieht mit.",
    accent: "text-emerald-700",
    bg: "from-emerald-50 to-white",
  },
  {
    eyebrow: "Was uns abhebt",
    title: "Therapeut-invited.\nDual-sided. Gesunde Fitness.",
    body:
      "Der Erstkontakt läuft über Physio oder Osteopath, nicht den App-Store. Patient und Therapeut arbeiten im selben Tool. Keine Wettkampf-Logik, kein Schönheits-Hype.",
    accent: "text-slate-800",
    bg: "from-slate-50 to-white",
  },
];

export default function PitchIntro() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const isLast = index === slides.length - 1;

  const goNext = () => {
    if (isLast) {
      router.push("/willkommen");
    } else {
      setIndex((i) => i + 1);
    }
  };

  return (
    <div
      className={`flex min-h-screen flex-col bg-gradient-to-b ${slide.bg} transition-colors duration-500`}
    >
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-between px-6 py-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <span className="font-semibold tracking-tight">Koaly</span>
            <span className="ml-2 rounded-full bg-slate-900/90 px-2 py-0.5 text-[10px] font-medium text-white">
              Proto · Demo
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/willkommen")}
            className="gap-1 text-slate-500"
          >
            <SkipForward className="h-4 w-4" /> Skip
          </Button>
        </div>

        <div className="flex flex-1 flex-col justify-center">
          <div className={`mb-3 text-sm font-medium uppercase tracking-wider ${slide.accent}`}>
            {slide.eyebrow}
          </div>
          <h1 className="whitespace-pre-line text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {slide.title}
          </h1>
          <p className="mt-6 max-w-lg text-lg text-slate-600">{slide.body}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-slate-900" : "w-4 bg-slate-300"
                }`}
              />
            ))}
          </div>
          <Button onClick={goNext} className="gap-1.5" size="lg">
            {isLast ? "Proto starten" : "Weiter"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
