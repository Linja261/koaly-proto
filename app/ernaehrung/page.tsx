"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { anna, foodChips } from "@/lib/mock-data";
import { Utensils, Plus } from "lucide-react";

export default function ErnaehrungPage() {
  const [loggedToday, setLoggedToday] = useState<string[]>(anna.meals.map((m) => m.label));

  const addMeal = (label: string) => {
    if (loggedToday.includes(label)) return;
    setLoggedToday((prev) => [...prev, label]);
    toast.success(`"${label}" geloggt`, {
      description: "Dr. Sommer sieht es im Dashboard.",
    });
  };

  return (
    <div className="mx-auto max-w-xl space-y-5 px-4 py-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">Ernährung</div>
        <h1 className="text-2xl font-semibold tracking-tight">Heute</h1>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {anna.dietConstraints.map((c) => (
            <Badge key={c} variant="secondary" className="font-normal">
              {c}
            </Badge>
          ))}
        </div>
      </div>

      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="flex items-center gap-2">
            <Utensils className="h-4 w-4 text-sky-600" />
            <h2 className="font-semibold">Geloggt heute</h2>
          </div>

          {loggedToday.length === 0 ? (
            <p className="text-sm text-slate-500">Noch nichts geloggt. Tipp unten auf eine Mahlzeit.</p>
          ) : (
            <div className="space-y-2">
              {loggedToday.map((label) => {
                const chip = foodChips.find((c) => c.label === label);
                const meal = anna.meals.find((m) => m.label === label);
                return (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-xl border border-sky-100 bg-sky-50 p-3"
                  >
                    <div>
                      <div className="text-sm font-medium">{label}</div>
                      <div className="flex gap-1 mt-0.5">
                        {(chip?.tags ?? meal?.tags ?? []).map((t) => (
                          <span key={t} className="text-xs text-slate-500">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-slate-500">{meal?.time ?? "jetzt"}</span>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <Plus className="h-4 w-4 text-sky-600" />
            <h2 className="font-semibold">Schnell-Log</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {foodChips.map((chip) => {
              const selected = loggedToday.includes(chip.label);
              return (
                <button
                  key={chip.label}
                  onClick={() => addMeal(chip.label)}
                  disabled={selected}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    selected
                      ? "border-slate-200 bg-slate-100 text-slate-400"
                      : "border-slate-200 bg-white text-slate-700 hover:border-sky-500 hover:bg-sky-50"
                  }`}
                >
                  {selected ? "✓ " : "+ "}
                  {chip.label}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Hinweis: In der echten App auch über WhatsApp möglich — siehe Tab &quot;WhatsApp&quot;.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
