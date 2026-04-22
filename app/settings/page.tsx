"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { anna } from "@/lib/mock-data";
import { MessageCircle, Bell, Smartphone } from "lucide-react";

export default function SettingsPage() {
  const [remindApp, setRemindApp] = useState(true);
  const [remindWhatsApp, setRemindWhatsApp] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(true);
  const [therapistUpdates, setTherapistUpdates] = useState(true);

  return (
    <div className="mx-auto max-w-xl space-y-5 px-4 py-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">Einstellungen</div>
        <h1 className="text-2xl font-semibold tracking-tight">Reminder &amp; Kontakt</h1>
      </div>

      <Card>
        <CardContent className="flex items-center gap-4 p-5">
          <Avatar className="h-12 w-12 bg-emerald-100">
            <AvatarFallback className="bg-emerald-100 text-emerald-700">MS</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="text-sm font-medium">{anna.therapist}</div>
            <div className="text-xs text-slate-500">Osteopathie · Praxis Ruhrgebiet</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4 p-5">
          <h2 className="font-semibold">Reminder-Kanal</h2>

          <div className="flex items-center justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100">
                <Smartphone className="h-4 w-4 text-slate-600" />
              </div>
              <div>
                <Label className="font-medium">App-Push</Label>
                <p className="text-xs text-slate-500">Morgens und nachmittags</p>
              </div>
            </div>
            <Switch checked={remindApp} onCheckedChange={setRemindApp} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
                <MessageCircle className="h-4 w-4 text-emerald-700" />
              </div>
              <div>
                <Label className="font-medium">WhatsApp</Label>
                <p className="text-xs text-slate-500">Für Schnell-Logs und Nudges</p>
              </div>
            </div>
            <Switch checked={remindWhatsApp} onCheckedChange={setRemindWhatsApp} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4 p-5">
          <h2 className="font-semibold">Weitere Benachrichtigungen</h2>

          <div className="flex items-center justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100">
                <Bell className="h-4 w-4 text-slate-600" />
              </div>
              <div>
                <Label className="font-medium">Wochen-Rückblick</Label>
                <p className="text-xs text-slate-500">Freitag 19:00</p>
              </div>
            </div>
            <Switch checked={weeklyReport} onCheckedChange={setWeeklyReport} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-sky-100">
                <Bell className="h-4 w-4 text-sky-700" />
              </div>
              <div>
                <Label className="font-medium">Nachrichten von Dr. Sommer</Label>
                <p className="text-xs text-slate-500">Plan-Anpassungen, Kommentare</p>
              </div>
            </div>
            <Switch checked={therapistUpdates} onCheckedChange={setTherapistUpdates} />
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-slate-400">
        Demo-Proto · Einstellungen werden nicht gespeichert
      </p>
    </div>
  );
}
