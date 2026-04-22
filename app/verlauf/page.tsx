"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { anna } from "@/lib/mock-data";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";
import { TrendingDown, Dumbbell, Flame } from "lucide-react";

export default function VerlaufPage() {
  const data = anna.weekHistory;
  const avgPain = Math.round((data.reduce((s, d) => s + d.painLevel, 0) / data.length) * 10) / 10;
  const trainedDays = data.filter((d) => d.exercisesDone > 0).length;
  const totalExercises = data.reduce((s, d) => s + d.exercisesDone, 0);

  return (
    <div className="mx-auto max-w-xl space-y-5 px-4 py-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">Verlauf</div>
        <h1 className="text-2xl font-semibold tracking-tight">Letzte 7 Tage</h1>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 text-slate-500">
              <TrendingDown className="h-3.5 w-3.5" />
              <span className="text-xs">Ø Schmerz</span>
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold">{avgPain}</div>
            <div className="text-xs text-emerald-700">−33% vs. Vorwoche</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Dumbbell className="h-3.5 w-3.5" />
              <span className="text-xs">Aktive Tage</span>
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold">{trainedDays}/7</div>
            <div className="text-xs text-slate-500">{totalExercises} Übungen</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Flame className="h-3.5 w-3.5" />
              <span className="text-xs">Streak</span>
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold">{anna.streakDays}</div>
            <div className="text-xs text-slate-500">Tage am Stück</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-5">
          <h2 className="mb-3 font-semibold">Schmerz-Verlauf</h2>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" fontSize={11} stroke="#64748b" />
                <YAxis domain={[0, 10]} fontSize={11} stroke="#64748b" />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
                <Line
                  type="monotone"
                  dataKey="painLevel"
                  stroke="#0284c7"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "#0284c7" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <h2 className="mb-3 font-semibold">Trainings-Aktivität</h2>
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" fontSize={11} stroke="#64748b" />
                <YAxis domain={[0, 3]} fontSize={11} stroke="#64748b" />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
                <Bar dataKey="exercisesDone" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="border-emerald-100 bg-emerald-50">
        <CardContent className="p-5">
          <div className="flex items-start gap-3">
            <Badge className="bg-emerald-600">Dr. Sommer</Badge>
            <div className="flex-1">
              <p className="text-sm text-slate-700">
                &ldquo;Schmerz geht konstant zurück, super gemacht. Nächste Woche nehmen wir die Beckenboden-Übung
                auf 4 Sätze hoch.&rdquo;
              </p>
              <p className="mt-1 text-xs text-slate-500">vor 2 Tagen</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
