"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { allPatients } from "@/lib/mock-data";
import { AlertCircle, CheckCircle2, Clock, ChevronRight, Sparkles } from "lucide-react";

const statusConfig = {
  "on-track": { label: "On track", color: "bg-emerald-100 text-emerald-800", dot: "bg-emerald-500" },
  watch: { label: "Beobachten", color: "bg-amber-100 text-amber-800", dot: "bg-amber-500" },
  alert: { label: "Auffällig", color: "bg-rose-100 text-rose-800", dot: "bg-rose-500" },
} as const;

export default function TherapeutenListePage() {
  const alertCount = allPatients.filter((p) => p.status === "alert").length;
  const onTrackCount = allPatients.filter((p) => p.status === "on-track").length;

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">Praxis-Dashboard</div>
        <h1 className="text-2xl font-semibold tracking-tight">Meine Patienten</h1>
        <p className="mt-1 text-sm text-slate-600">
          {allPatients.length} aktive Therapien · sortiert nach letzter Aktivität
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span className="text-xs font-medium">On track</span>
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold">{onTrackCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 text-amber-700">
              <Clock className="h-3.5 w-3.5" />
              <span className="text-xs font-medium">Beobachten</span>
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold">
              {allPatients.filter((p) => p.status === "watch").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 text-rose-700">
              <AlertCircle className="h-3.5 w-3.5" />
              <span className="text-xs font-medium">Auffällig</span>
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold">{alertCount}</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2">
        {allPatients.map((p) => {
          const cfg = statusConfig[p.status];
          return (
            <Link key={p.id} href={`/therapeut/${p.id}`}>
              <Card className="transition hover:border-slate-300 hover:shadow-sm">
                <CardContent className="flex items-center gap-4 p-4">
                  <Avatar className="h-11 w-11 bg-slate-100">
                    <AvatarFallback className="bg-slate-100 text-slate-700">
                      {p.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{p.name}</span>
                      <span className={`h-2 w-2 rounded-full ${cfg.dot}`} />
                      <span className="text-xs text-slate-500">· {p.age}</span>
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-xs text-slate-500">{p.rehabSummary}</div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                      <span>Zuletzt {p.lastActive}</span>
                      <span>·</span>
                      <span>Schmerz {p.painLevel}/10</span>
                      <span>·</span>
                      <span>Streak {p.streakDays}</span>
                    </div>
                  </div>
                  <Badge className={`${cfg.color} font-normal`}>{cfg.label}</Badge>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <Card className="border-slate-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50">
        <CardContent className="p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
              <Sparkles className="h-5 w-5 text-emerald-700" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">KI-Insights</h3>
                <Badge variant="secondary">coming soon</Badge>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                In der nächsten Version: Koaly erkennt Muster zwischen Blutwerten, Ernährung und
                Übungs-Response und schlägt dir präzisere Plan-Anpassungen vor. Z.B. &ldquo;Patienten mit
                Eisenmangel und Rückenthematik reagieren statistisch besser auf Beckenboden-Aktivierung
                als auf Glute Bridge.&rdquo;
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
