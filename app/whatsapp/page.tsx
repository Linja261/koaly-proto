"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { whatsappMessages } from "@/lib/mock-data";
import { Send, Info, CheckCheck } from "lucide-react";

type Msg = { from: "koaly" | "anna"; time: string; text: string };

export default function WhatsAppPage() {
  const [messages, setMessages] = useState<Msg[]>(whatsappMessages as Msg[]);
  const [input, setInput] = useState("");

  const sendReply = () => {
    if (!input.trim()) return;
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;
    setMessages((prev) => [...prev, { from: "anna", time, text: input.trim() }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: "koaly",
          time,
          text: "Notiert ✓ Ich sag Dr. Sommer Bescheid, wenn etwas auffällt.",
        },
      ]);
    }, 900);
  };

  return (
    <div className="mx-auto max-w-xl space-y-5 px-4 py-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">Kanal</div>
        <h1 className="text-2xl font-semibold tracking-tight">WhatsApp-Modus</h1>
        <p className="mt-1 text-sm text-slate-600">
          So sähe Koaly aus, wenn du keine App öffnen willst. Reminder und Schnell-Logs laufen direkt
          im Chat.
        </p>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="bg-[#075e54] px-4 py-3 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-lg">
              🌿
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">Koaly</div>
              <div className="text-xs text-emerald-100">zuletzt online gerade eben</div>
            </div>
          </div>
        </div>

        <div
          className="space-y-2 bg-[#ece5dd] p-4"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3) 0%, transparent 40%), radial-gradient(circle at 70% 70%, rgba(255,255,255,0.2) 0%, transparent 40%)",
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.from === "anna" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[78%] rounded-lg px-3 py-2 shadow-sm ${
                  m.from === "anna" ? "bg-[#dcf8c6]" : "bg-white"
                }`}
              >
                <p className="text-sm text-slate-900">{m.text}</p>
                <div className="mt-0.5 flex items-center justify-end gap-1">
                  <span className="text-[10px] text-slate-500">{m.time}</span>
                  {m.from === "anna" && <CheckCheck className="h-3 w-3 text-sky-500" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t bg-slate-50 p-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendReply()}
            placeholder="Nachricht schreiben…"
            className="flex-1"
          />
          <Button size="icon" onClick={sendReply} className="bg-[#075e54] hover:bg-[#064c44]">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-slate-500" />
            <h2 className="font-semibold">Warum WhatsApp?</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Badge className="mb-2 bg-emerald-100 text-emerald-800">Pro</Badge>
              <ul className="space-y-1 text-xs text-slate-600">
                <li>• Null Onboarding-Friktion</li>
                <li>• 70–80% Completion bei Challenges</li>
                <li>• Daumen-Distanz für Schnell-Log</li>
                <li>• Vertrauter Kanal, weniger Nervigkeit</li>
              </ul>
            </div>
            <div>
              <Badge className="mb-2 bg-rose-100 text-rose-800">Contra</Badge>
              <ul className="space-y-1 text-xs text-slate-600">
                <li>• DSGVO: Gesundheitsdaten heikel</li>
                <li>• Business-API-Kosten (~€900/Mon. × 1K User)</li>
                <li>• Meta-Lock-in</li>
                <li>• Kein Dashboard für Therapeut</li>
              </ul>
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            <strong className="text-slate-900">Empfehlung:</strong> Hybrid. Reminder und Schnell-Logs via
            WhatsApp, Training + Charts + Uploads in der App.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
