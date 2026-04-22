"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { anna } from "@/lib/mock-data";
import { ArrowRight, Stethoscope } from "lucide-react";

export default function WillkommenPage() {
  const router = useRouter();

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-10">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <Stethoscope className="h-8 w-8 text-emerald-700" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Willkommen, {anna.name.split(" ")[0]}.
        </h1>
        <p className="mt-2 text-slate-600">
          {anna.therapist} hat deinen Plan vorbereitet.
        </p>
      </div>

      <Card className="border-emerald-100 bg-white">
        <CardContent className="space-y-4 p-6">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Dein Rehab-Bild
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{anna.rehabSummary}</p>
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Ernährungs-Leitplanken
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {anna.dietConstraints.map((c) => (
                <Badge key={c} variant="secondary" className="font-normal">
                  {c}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Dein tägliches Zeitbudget
            </div>
            <p className="mt-2 text-sm text-slate-700">15–25 Min Training · 30 Sek Check-in</p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-slate-200 bg-slate-50">
        <CardContent className="p-4">
          <p className="text-sm text-slate-600">
            <strong className="text-slate-900">Kein App-Store, keine Registrierung.</strong> Dein Plan
            und dein Profil sind schon da — Dr. Sommer hat sie in der Praxis für dich eingerichtet. Du
            musst nur noch anfangen.
          </p>
        </CardContent>
      </Card>

      <Button onClick={() => router.push("/heute")} size="lg" className="gap-2">
        Los geht&apos;s <ArrowRight className="h-4 w-4" />
      </Button>

      <p className="text-center text-xs text-slate-400">
        Demo-Proto · keine echten Daten · kein Login
      </p>
    </div>
  );
}
