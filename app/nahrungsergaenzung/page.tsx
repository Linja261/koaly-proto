"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { anna } from "@/lib/mock-data";
import { Pill, Check, Stethoscope, Sun, Moon, Utensils } from "lucide-react";

const scheduleIcon = (schedule: string) => {
  if (schedule.includes("morgens") || schedule.includes("nüchtern")) return <Sun className="h-4 w-4" />;
  if (schedule.includes("abends") || schedule.includes("nach")) return <Moon className="h-4 w-4" />;
  return <Utensils className="h-4 w-4" />;
};

export default function NahrungsergaenzungPage() {
  const [takenIds, setTakenIds] = useState<string[]>([]);

  const toggle = (id: string, name: string) => {
    setTakenIds((prev) => {
      if (prev.includes(id)) return prev.filter((i) => i !== id);
      toast.success(`${name} geloggt`, {
        description: "Dr. Sommer sieht es im Dashboard.",
      });
      return [...prev, id];
    });
  };

  const total = anna.supplements.length;
  const taken = takenIds.length;

  return (
    <div className="mx-auto max-w-xl space-y-5 px-4 py-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Nahrungsergänzung
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Dein Plan</h1>
        <p className="mt-1 text-sm text-slate-600">
          Von {anna.therapist} basierend auf deinem Blutbild und Rehab-Kontext empfohlen.
        </p>
      </div>

      <Card className="border-emerald-100 bg-emerald-50/50">
        <CardContent className="flex items-center justify-between p-5">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-emerald-800">
              Heute
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold">
              {taken} / {total}
            </div>
            <div className="text-xs text-slate-500">eingenommen</div>
          </div>
          <Pill className="h-10 w-10 text-emerald-600/70" />
        </CardContent>
      </Card>

      <div className="space-y-2">
        {anna.supplements.map((s) => {
          const isTaken = takenIds.includes(s.id);
          return (
            <Card
              key={s.id}
              className={`transition ${isTaken ? "border-emerald-200 bg-emerald-50" : ""}`}
            >
              <CardContent className="flex items-start gap-3 p-4">
                <button
                  onClick={() => toggle(s.id, s.name)}
                  aria-label={isTaken ? "Abwählen" : "Abhaken"}
                  className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                    isTaken
                      ? "border-emerald-600 bg-emerald-600"
                      : "border-slate-300 hover:border-emerald-500"
                  }`}
                >
                  {isTaken && <Check className="h-4 w-4 text-white" />}
                </button>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      className={`font-medium ${
                        isTaken ? "text-slate-500 line-through" : ""
                      }`}
                    >
                      {s.name}
                    </span>
                    <span className="font-mono text-xs text-slate-500">{s.dose}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    {scheduleIcon(s.schedule)}
                    <span>{s.schedule}</span>
                  </div>
                  <div className="mt-2 text-xs text-slate-600">{s.reason}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="border-sky-100 bg-sky-50/50">
        <CardContent className="flex items-start gap-3 p-4">
          <Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
          <div className="text-xs text-slate-700">
            <p>
              <strong className="text-slate-900">Therapeut-verordnet.</strong> Dr. Sommer passt deinen
              NEM-Plan quartalsweise anhand deiner Blutwerte an. Bei Fragen: Nachricht über Settings.
            </p>
            <Link href="/upload" className="mt-1 inline-block text-sky-700 hover:underline">
              Neues Blutbild hochladen →
            </Link>
          </div>
        </CardContent>
      </Card>

      <Card className="border-amber-100 bg-amber-50/50">
        <CardContent className="p-4">
          <p className="text-xs text-amber-900">
            <strong>Wichtig:</strong> Nahrungsergänzung ersetzt keine medikamentöse Therapie.
            Einnahme-Empfehlungen hier sind individuell nach Blutbild &amp; Rehab-Kontext. Bei
            Schwangerschaft oder Medikamenten-Wechselwirkungen: Rücksprache mit Dr. Sommer.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
