"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { anna, foodChips } from "@/lib/mock-data";
import { Check, ChevronRight, Utensils, Dumbbell, Activity, Pill } from "lucide-react";

export default function HeutePage() {
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [pain, setPain] = useState([anna.painLevel]);
  const [energy, setEnergy] = useState([anna.energyLevel]);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [supplementsTaken, setSupplementsTaken] = useState<string[]>([]);

  const done = doneIds.length;
  const total = anna.exercises.length;
  const completion = Math.round((done / total) * 100);

  const toggleChip = (label: string) => {
    setSelectedChips((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  const today = new Date().toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="mx-auto max-w-xl space-y-5 px-4 py-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">Heute</div>
        <h1 className="text-2xl font-semibold tracking-tight">{today}</h1>
      </div>

      <Card className="border-emerald-100 bg-gradient-to-br from-emerald-50 to-white">
        <CardContent className="flex items-center gap-4 p-5">
          <Avatar className="h-12 w-12 border border-emerald-200 bg-white">
            <AvatarFallback className="bg-white text-emerald-700">MS</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="text-sm font-medium">{anna.therapist}</div>
            <div className="text-xs text-slate-500">Osteopathie · sieht deinen Verlauf mit</div>
          </div>
          <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
            Streak {anna.streakDays}
          </Badge>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="h-4 w-4 text-emerald-700" />
              <h2 className="font-semibold">Heute trainieren</h2>
            </div>
            <span className="font-mono text-xs text-slate-500">
              {done}/{total}
            </span>
          </div>
          <Progress value={completion} className="mb-4 h-1.5" />

          <div className="space-y-2">
            {anna.exercises.map((ex) => {
              const isDone = doneIds.includes(ex.id);
              return (
                <Link
                  key={ex.id}
                  href={`/training/${ex.id}`}
                  className={`flex items-center gap-3 rounded-xl border p-3 transition hover:bg-slate-50 ${
                    isDone ? "border-emerald-200 bg-emerald-50" : "border-slate-200"
                  }`}
                >
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setDoneIds((prev) =>
                        prev.includes(ex.id) ? prev.filter((i) => i !== ex.id) : [...prev, ex.id]
                      );
                    }}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                      isDone
                        ? "border-emerald-600 bg-emerald-600"
                        : "border-slate-300 hover:border-emerald-500"
                    }`}
                    aria-label={isDone ? "Abgewählt" : "Abhaken"}
                  >
                    {isDone && <Check className="h-4 w-4 text-white" />}
                  </button>
                  <div className="flex-1">
                    <div className={`text-sm font-medium ${isDone ? "text-slate-500 line-through" : ""}`}>
                      {ex.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {ex.duration} · {ex.sets}×{ex.reps}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Activity className="h-4 w-4 text-sky-600" />
            <h2 className="font-semibold">Wie fühlst du dich?</h2>
          </div>

          <div className="space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-slate-600">Schmerz</span>
                <span className="font-mono text-sm font-medium">{pain[0]} / 10</span>
              </div>
              <Slider value={pain} onValueChange={setPain} max={10} step={1} />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-slate-600">Energie</span>
                <span className="font-mono text-sm font-medium">{energy[0]} / 10</span>
              </div>
              <Slider value={energy} onValueChange={setEnergy} max={10} step={1} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Pill className="h-4 w-4 text-emerald-700" />
              <h2 className="font-semibold">Nahrungsergänzung</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-500">
                {supplementsTaken.length}/{anna.supplements.length}
              </span>
              <Link
                href="/nahrungsergaenzung"
                className="text-xs text-slate-500 hover:text-slate-900"
              >
                Alle →
              </Link>
            </div>
          </div>
          <div className="space-y-1.5">
            {anna.supplements.slice(0, 3).map((s) => {
              const isTaken = supplementsTaken.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() =>
                    setSupplementsTaken((prev) =>
                      prev.includes(s.id) ? prev.filter((i) => i !== s.id) : [...prev, s.id]
                    )
                  }
                  className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                    isTaken
                      ? "border-emerald-200 bg-emerald-50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      isTaken
                        ? "border-emerald-600 bg-emerald-600"
                        : "border-slate-300"
                    }`}
                  >
                    {isTaken && <Check className="h-3.5 w-3.5 text-white" />}
                  </span>
                  <div className="flex-1 text-sm">
                    <span className={isTaken ? "text-slate-500 line-through" : "font-medium"}>
                      {s.name}
                    </span>
                    <span className="ml-2 font-mono text-xs text-slate-500">{s.dose}</span>
                  </div>
                  <span className="text-xs text-slate-400">{s.schedule.split(",")[0]}</span>
                </button>
              );
            })}
            {anna.supplements.length > 3 && (
              <Link
                href="/nahrungsergaenzung"
                className="block pt-1 text-center text-xs text-slate-500 hover:text-slate-900"
              >
                + {anna.supplements.length - 3} weitere
              </Link>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Utensils className="h-4 w-4 text-sky-600" />
              <h2 className="font-semibold">Schnell-Log Ernährung</h2>
            </div>
            <Link href="/ernaehrung" className="text-xs text-slate-500 hover:text-slate-900">
              Alle Mahlzeiten →
            </Link>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {foodChips.slice(0, 8).map((chip) => {
              const selected = selectedChips.includes(chip.label);
              return (
                <button
                  key={chip.label}
                  onClick={() => toggleChip(chip.label)}
                  className={`rounded-full border px-3 py-1 text-xs transition ${
                    selected
                      ? "border-sky-500 bg-sky-100 text-sky-800"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                  }`}
                >
                  {selected && <span className="mr-1">✓</span>}
                  {chip.label}
                </button>
              );
            })}
          </div>
          {selectedChips.length > 0 && (
            <p className="mt-3 text-xs text-slate-500">
              {selectedChips.length} geloggt · Dr. Sommer wird es sehen
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
