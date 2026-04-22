"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Exercise } from "@/lib/mock-data";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";

export function TrainingDetail({ exercise }: { exercise: Exercise }) {
  const [currentSet, setCurrentSet] = useState(1);
  const [completedSets, setCompletedSets] = useState(0);
  const allDone = completedSets >= exercise.sets;

  const markSet = () => {
    const next = completedSets + 1;
    setCompletedSets(next);
    if (next < exercise.sets) setCurrentSet(next + 1);
  };

  return (
    <div className="mx-auto max-w-xl space-y-5 px-4 py-6">
      <Link
        href="/heute"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" /> Zurück zu Heute
      </Link>

      <div>
        <Badge variant="secondary" className="mb-2">
          {exercise.category}
        </Badge>
        <h1 className="text-3xl font-semibold tracking-tight">{exercise.name}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {exercise.duration} · {exercise.sets} Sätze à {exercise.reps}
        </p>
      </div>

      <Card>
        <CardContent className="p-5">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
            So geht&apos;s
          </h2>
          <p className="leading-relaxed text-slate-700">{exercise.description}</p>
        </CardContent>
      </Card>

      <Card className={allDone ? "border-emerald-200 bg-emerald-50" : ""}>
        <CardContent className="p-6">
          <div className="text-center">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Aktueller Satz
            </div>
            <div className="mt-1 font-mono text-6xl font-semibold tracking-tight">
              {Math.min(currentSet, exercise.sets)} / {exercise.sets}
            </div>
            <div className="mt-1 text-sm text-slate-500">{exercise.reps}</div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                setCompletedSets(Math.max(0, completedSets - 1));
                setCurrentSet(Math.max(1, currentSet - 1));
              }}
              disabled={completedSets === 0}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              className="min-w-[180px] gap-2"
              onClick={markSet}
              disabled={allDone}
            >
              {allDone ? (
                <>
                  <Check className="h-4 w-4" />
                  Übung fertig
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Satz abhaken
                </>
              )}
            </Button>
          </div>

          <div className="mt-5 flex justify-center gap-1.5">
            {Array.from({ length: exercise.sets }).map((_, i) => (
              <div
                key={i}
                className={`h-2 w-8 rounded-full transition-all ${
                  i < completedSets ? "bg-emerald-600" : "bg-slate-200"
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {allDone && (
        <Link href="/heute">
          <Button variant="secondary" className="w-full">
            Zurück zur Übersicht
          </Button>
        </Link>
      )}
    </div>
  );
}
