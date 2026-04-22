"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import type { Patient } from "@/lib/mock-data";
import { anna, supplementLibrary } from "@/lib/mock-data";
import {
  ArrowLeft,
  Sparkles,
  Plus,
  X,
  FileText,
  MessageSquare,
  Pill,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const availableExercises = [
  "Katze-Kuh",
  "Beckenboden-Aktivierung",
  "Glute Bridge",
  "Dead Bug",
  "Bird Dog",
  "Superman",
  "Hüftöffner",
  "Schulterblatt-Retraktion",
];

export function PatientDetail({ patient }: { patient: Patient }) {
  const exercisesSource = patient.exercises.length > 0 ? patient.exercises : anna.exercises;
  const [planExercises, setPlanExercises] = useState(
    exercisesSource.map((e) => e.name)
  );
  const [newExercise, setNewExercise] = useState<string | null>(null);

  const supplementsSource = patient.supplements.length > 0 ? patient.supplements : anna.supplements;
  const [plannedSupplements, setPlannedSupplements] = useState(
    supplementsSource.map((s) => ({ name: s.name, dose: s.dose, schedule: s.schedule }))
  );
  const [showSupplementPicker, setShowSupplementPicker] = useState(false);

  const addSupplement = (name: string) => {
    if (plannedSupplements.some((s) => s.name === name)) return;
    setPlannedSupplements((prev) => [
      ...prev,
      { name, dose: "1 × täglich", schedule: "zum Essen" },
    ]);
    setShowSupplementPicker(false);
    toast.success(`${name} empfohlen`, {
      description: `${patient.name.split(" ")[0]} sieht es beim nächsten Öffnen.`,
    });
  };

  const removeSupplement = (name: string) => {
    setPlannedSupplements((prev) => prev.filter((s) => s.name !== name));
    toast(`${name} entfernt`);
  };

  const addExercise = (name: string) => {
    if (planExercises.includes(name)) return;
    setPlanExercises((prev) => [...prev, name]);
    setNewExercise(null);
    toast.success(`"${name}" zum Plan hinzugefügt`, {
      description: `${patient.name.split(" ")[0]} sieht es morgen früh.`,
    });
  };

  const removeExercise = (name: string) => {
    setPlanExercises((prev) => prev.filter((e) => e !== name));
    toast(`"${name}" entfernt`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-6">
      <Link
        href="/therapeut"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" /> Zurück zur Liste
      </Link>

      <Card>
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            <Avatar className="h-14 w-14 bg-slate-100">
              <AvatarFallback className="bg-slate-100 text-slate-700">
                {patient.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold tracking-tight">{patient.name}</h1>
              <p className="text-sm text-slate-500">
                {patient.age} Jahre · Zuletzt aktiv {patient.lastActive}
              </p>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Nachricht
            </Button>
          </div>

          <div className="mt-5">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500">Rehab-Bild</div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{patient.rehabSummary}</p>
          </div>

          {patient.dietConstraints.length > 0 && (
            <div className="mt-4">
              <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Ernährungs-Leitplanken
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {patient.dietConstraints.map((c) => (
                  <Badge key={c} variant="secondary" className="font-normal">
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="p-5">
            <h2 className="mb-3 text-sm font-semibold">Schmerz-Verlauf (7 Tage)</h2>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={patient.weekHistory}
                  margin={{ top: 5, right: 5, bottom: 5, left: -20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" fontSize={10} stroke="#64748b" />
                  <YAxis domain={[0, 10]} fontSize={10} stroke="#64748b" />
                  <Tooltip contentStyle={{ borderRadius: 8, fontSize: 11 }} />
                  <Line
                    type="monotone"
                    dataKey="painLevel"
                    stroke="#0284c7"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <h2 className="mb-3 text-sm font-semibold">Aktivität (7 Tage)</h2>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={patient.weekHistory}
                  margin={{ top: 5, right: 5, bottom: 5, left: -20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" fontSize={10} stroke="#64748b" />
                  <YAxis domain={[0, 3]} fontSize={10} stroke="#64748b" />
                  <Tooltip contentStyle={{ borderRadius: 8, fontSize: 11 }} />
                  <Line
                    type="monotone"
                    dataKey="exercisesDone"
                    stroke="#059669"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Aktiver Plan</h2>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setNewExercise("picker")}
              className="gap-1"
            >
              <Plus className="h-4 w-4" />
              Übung hinzufügen
            </Button>
          </div>

          <div className="space-y-2">
            {planExercises.map((ex, idx) => (
              <div
                key={ex}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 font-mono text-xs text-emerald-800">
                  {idx + 1}
                </div>
                <span className="flex-1 text-sm font-medium">{ex}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeExercise(ex)}
                  className="text-slate-400 hover:text-rose-600"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          {newExercise === "picker" && (
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="mb-2 text-xs font-medium text-slate-600">Übung auswählen</div>
              <div className="flex flex-wrap gap-1.5">
                {availableExercises
                  .filter((e) => !planExercises.includes(e))
                  .map((e) => (
                    <button
                      key={e}
                      onClick={() => addExercise(e)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs transition hover:border-emerald-500 hover:bg-emerald-50"
                    >
                      + {e}
                    </button>
                  ))}
              </div>
              <button
                onClick={() => setNewExercise(null)}
                className="mt-2 text-xs text-slate-500 hover:text-slate-900"
              >
                Abbrechen
              </button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Pill className="h-4 w-4 text-emerald-700" />
              <h2 className="font-semibold">Empfohlene Nahrungsergänzung</h2>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowSupplementPicker(true)}
              className="gap-1"
            >
              <Plus className="h-4 w-4" />
              Hinzufügen
            </Button>
          </div>

          <div className="space-y-2">
            {plannedSupplements.map((s) => (
              <div
                key={s.name}
                className="flex items-start gap-3 rounded-xl border border-slate-200 p-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                  <Pill className="h-4 w-4 text-emerald-700" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-sm font-medium">{s.name}</span>
                    <span className="font-mono text-xs text-slate-500">{s.dose}</span>
                  </div>
                  <div className="text-xs text-slate-500">{s.schedule}</div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeSupplement(s.name)}
                  className="text-slate-400 hover:text-rose-600"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            {plannedSupplements.length === 0 && (
              <p className="text-sm text-slate-500">Keine Empfehlungen hinterlegt.</p>
            )}
          </div>

          {showSupplementPicker && (
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="mb-2 text-xs font-medium text-slate-600">
                Aus Bibliothek empfehlen
              </div>
              <div className="flex flex-wrap gap-1.5">
                {supplementLibrary
                  .filter((n) => !plannedSupplements.some((s) => s.name === n))
                  .map((n) => (
                    <button
                      key={n}
                      onClick={() => addSupplement(n)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs transition hover:border-emerald-500 hover:bg-emerald-50"
                    >
                      + {n}
                    </button>
                  ))}
              </div>
              <button
                onClick={() => setShowSupplementPicker(false)}
                className="mt-2 text-xs text-slate-500 hover:text-slate-900"
              >
                Abbrechen
              </button>
            </div>
          )}

          <p className="mt-3 text-xs text-slate-500">
            Basis: letztes Blutbild. KI-Insights schlagen künftig Anpassungen vor.
          </p>
        </CardContent>
      </Card>

      {patient.uploads.length > 0 && (
        <Card>
          <CardContent className="p-5">
            <h2 className="mb-3 font-semibold">Hochgeladene Dokumente</h2>
            <div className="space-y-2">
              {patient.uploads.map((u) => (
                <div
                  key={u.name}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100">
                    <FileText className="h-5 w-5 text-sky-700" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{u.name}</div>
                    <div className="text-xs text-slate-500">{u.uploadedAt}</div>
                  </div>
                  <Badge variant="secondary">{u.type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-slate-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50">
        <CardContent className="p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
              <Sparkles className="h-5 w-5 text-emerald-700" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">KI-Empfehlung</h3>
                <Badge variant="secondary">coming soon</Badge>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Basierend auf {patient.name.split(" ")[0]}s Verlauf + Blutbild: &ldquo;Bei Eisenmangel +
                Rückenthematik reagieren ähnliche Patienten statistisch besser auf Beckenboden-Fokus.
                Empfehlung: Beckenboden-Sätze um 1 erhöhen, Glute Bridge beibehalten.&rdquo;
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
