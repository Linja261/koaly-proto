# Koaly — Proto

Therapie, die nach dem Termin weitergeht. Klickbarer Prototyp.

**Live:** https://linja261.github.io/koaly-proto/

## Was ist das?
Design-Thinking-Sprint-Prototyp einer Gesundheits-App, die zwischen Physio-/Osteopathie-Terminen den Fortschritt trägt.

Kern-Differenzierung:
1. **Therapeut-invited Onboarding** — Erstkontakt läuft über den Therapeuten, nicht den App-Store
2. **Dual-sided** — Patient und Therapeut arbeiten im selben Tool
3. **Gesunde Fitness statt Körperoptik** — kein Strava-Wettkampf, keine Schönheits-Metriken

## Stack
- Next.js 16 (App Router, TypeScript strict)
- Tailwind CSS 4 + shadcn/ui
- Recharts für Charts
- Static Export → GitHub Pages

## Lokal starten
```bash
npm install
npm run dev
```

## Demo-Pfad
1. `/` Pitch-Intro (3 Slides)
2. `/willkommen` Therapeut-invited Onboarding
3. `/heute` Tägliches Check-in (Training + Schmerz/Energie + Ernährung)
4. `/training/1` Übung mit Set-Counter
5. `/ernaehrung` Chips-Log
6. `/upload` Dokument-Upload (Blutbild-Mock)
7. `/whatsapp` Mock-Chat + Pro/Contra-Abwägung
8. `/verlauf` Wochen-Charts
9. `/settings` Reminder-Kanal-Toggle
10. Header-Toggle → `/therapeut` Patient-Liste
11. `/therapeut/anna` Patient-Detail mit Plan-Editor

## Hintergrund
Teil des Design-Thinking-Sprints im KnowledgeOS (15_HEALTHAPP):
- Personas, JTBD, Wettbewerber-Scan → `01_empathize.md`
- Value Prop, User Journey, WhatsApp-Abwägung → `02_define.md`
- Feature-Shortlist, Storyboard → `03_ideate.md`
- Prototype-Scope → `04_prototype_scope.md`
