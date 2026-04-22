export type Exercise = {
  id: string;
  name: string;
  category: "rücken" | "becken" | "mobilität" | "kraft";
  duration: string;
  sets: number;
  reps: string;
  description: string;
  done: boolean;
};

export type Meal = {
  id: string;
  label: string;
  time: string;
  tags: string[];
};

export type DayRecord = {
  date: string;
  painLevel: number;
  energyLevel: number;
  exercisesDone: number;
  exercisesTotal: number;
};

export type Supplement = {
  id: string;
  name: string;
  dose: string;
  schedule: string;
  reason: string;
  takenToday: boolean;
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  therapist: string;
  rehabSummary: string;
  dietConstraints: string[];
  supplements: Supplement[];
  painLevel: number;
  energyLevel: number;
  streakDays: number;
  lastActive: string;
  status: "on-track" | "watch" | "alert";
  exercises: Exercise[];
  meals: Meal[];
  weekHistory: DayRecord[];
  uploads: { name: string; uploadedAt: string; type: string }[];
};

export const anna: Patient = {
  id: "anna",
  name: "Anna Weber",
  age: 38,
  therapist: "Dr. Miriam Sommer",
  rehabSummary:
    "Chronische Rückenschmerzen nach Beckenboden-OP (2023). Eisenmangel, Laktoseintoleranz. Fokus: Beckenboden, untere Wirbelsäule, Ernährung eisenreich.",
  dietConstraints: ["laktosefrei", "eisenreich", "zuckerarm"],
  supplements: [
    {
      id: "s1",
      name: "Eisen-Bisglycinat",
      dose: "25 mg",
      schedule: "morgens, nüchtern",
      reason: "Eisenmangel laut Blutbild 03/2026",
      takenToday: false,
    },
    {
      id: "s2",
      name: "Vitamin D3 + K2",
      dose: "2000 IE",
      schedule: "zur Hauptmahlzeit",
      reason: "Niedriger Vitamin-D-Spiegel, Unterstützung Knochenstoffwechsel",
      takenToday: false,
    },
    {
      id: "s3",
      name: "Magnesiumcitrat",
      dose: "300 mg",
      schedule: "abends",
      reason: "Muskelentspannung, unterstützt Beckenbodenarbeit",
      takenToday: false,
    },
    {
      id: "s4",
      name: "Omega-3 (EPA/DHA)",
      dose: "1000 mg",
      schedule: "zum Essen",
      reason: "Entzündungshemmend, Gelenkunterstützung",
      takenToday: false,
    },
  ],
  painLevel: 4,
  energyLevel: 6,
  streakDays: 5,
  lastActive: "heute, 08:42",
  status: "on-track",
  exercises: [
    {
      id: "1",
      name: "Katze-Kuh",
      category: "mobilität",
      duration: "3 Min",
      sets: 2,
      reps: "8 Wdh.",
      description:
        "Im Vierfüßlerstand. Einatmen: Rücken wölbt sich, Blick nach oben. Ausatmen: Rücken rund, Blick zum Bauch. Sanft, keine Endgrade erzwingen.",
      done: false,
    },
    {
      id: "2",
      name: "Beckenboden-Aktivierung",
      category: "becken",
      duration: "5 Min",
      sets: 3,
      reps: "10 Wdh.",
      description:
        "Rückenlage, Knie aufgestellt. Beckenboden anspannen (als würdest du Wasser halten), 5 Sek., dann bewusst loslassen. Atmung natürlich weiter.",
      done: false,
    },
    {
      id: "3",
      name: "Glute Bridge",
      category: "kraft",
      duration: "4 Min",
      sets: 3,
      reps: "12 Wdh.",
      description:
        "Rückenlage, Füße hüftbreit. Becken heben, kurz halten, langsam senken. Beckenboden bewusst mitaktivieren.",
      done: false,
    },
  ],
  meals: [
    { id: "m1", label: "Haferporridge mit Beeren", time: "07:30", tags: ["eisenreich", "laktosefrei"] },
    { id: "m2", label: "Salat mit Lachs", time: "12:15", tags: ["omega-3", "eisenreich"] },
  ],
  weekHistory: [
    { date: "Mo", painLevel: 6, energyLevel: 4, exercisesDone: 2, exercisesTotal: 3 },
    { date: "Di", painLevel: 5, energyLevel: 5, exercisesDone: 3, exercisesTotal: 3 },
    { date: "Mi", painLevel: 5, energyLevel: 5, exercisesDone: 1, exercisesTotal: 3 },
    { date: "Do", painLevel: 4, energyLevel: 6, exercisesDone: 3, exercisesTotal: 3 },
    { date: "Fr", painLevel: 4, energyLevel: 6, exercisesDone: 3, exercisesTotal: 3 },
    { date: "Sa", painLevel: 3, energyLevel: 7, exercisesDone: 2, exercisesTotal: 3 },
    { date: "So", painLevel: 4, energyLevel: 6, exercisesDone: 0, exercisesTotal: 3 },
  ],
  uploads: [
    { name: "Blutbild_2026_03.pdf", uploadedAt: "vor 3 Tagen", type: "Blutbild" },
  ],
};

export const markus: Patient = {
  id: "markus",
  name: "Markus Lang",
  age: 52,
  therapist: "Dr. Miriam Sommer",
  rehabSummary: "Schulter-Impingement rechts, sitzender Beruf. Fokus: Mobilität, Kräftigung Schulterblatt.",
  dietConstraints: ["entzündungshemmend"],
  supplements: [
    {
      id: "m-s1",
      name: "Kurkuma + Piperin",
      dose: "500 mg",
      schedule: "zum Essen",
      reason: "Entzündungshemmend bei Schulter-Impingement",
      takenToday: false,
    },
    {
      id: "m-s2",
      name: "Omega-3",
      dose: "1500 mg",
      schedule: "zum Essen",
      reason: "Gelenke, anti-inflammatorisch",
      takenToday: false,
    },
  ],
  painLevel: 7,
  energyLevel: 4,
  streakDays: 0,
  lastActive: "vor 4 Tagen",
  status: "alert",
  exercises: [],
  meals: [],
  weekHistory: [
    { date: "Mo", painLevel: 6, energyLevel: 4, exercisesDone: 1, exercisesTotal: 3 },
    { date: "Di", painLevel: 7, energyLevel: 3, exercisesDone: 0, exercisesTotal: 3 },
    { date: "Mi", painLevel: 7, energyLevel: 3, exercisesDone: 0, exercisesTotal: 3 },
    { date: "Do", painLevel: 8, energyLevel: 3, exercisesDone: 0, exercisesTotal: 3 },
    { date: "Fr", painLevel: 7, energyLevel: 4, exercisesDone: 0, exercisesTotal: 3 },
    { date: "Sa", painLevel: 7, energyLevel: 4, exercisesDone: 0, exercisesTotal: 3 },
    { date: "So", painLevel: 7, energyLevel: 4, exercisesDone: 0, exercisesTotal: 3 },
  ],
  uploads: [],
};

export const sonja: Patient = {
  id: "sonja",
  name: "Sonja Kraus",
  age: 29,
  therapist: "Dr. Miriam Sommer",
  rehabSummary: "Läuferknie nach Halbmarathon. Fokus: Hüftabduktion, Quadrizeps-Balance, Lauftechnik.",
  dietConstraints: [],
  supplements: [
    {
      id: "so-s1",
      name: "Magnesium",
      dose: "400 mg",
      schedule: "nach dem Lauftraining",
      reason: "Muskelregeneration, Krampfprophylaxe",
      takenToday: false,
    },
  ],
  painLevel: 2,
  energyLevel: 8,
  streakDays: 12,
  lastActive: "heute, 07:15",
  status: "on-track",
  exercises: [],
  meals: [],
  weekHistory: [
    { date: "Mo", painLevel: 3, energyLevel: 7, exercisesDone: 3, exercisesTotal: 3 },
    { date: "Di", painLevel: 3, energyLevel: 7, exercisesDone: 3, exercisesTotal: 3 },
    { date: "Mi", painLevel: 2, energyLevel: 8, exercisesDone: 3, exercisesTotal: 3 },
    { date: "Do", painLevel: 2, energyLevel: 8, exercisesDone: 3, exercisesTotal: 3 },
    { date: "Fr", painLevel: 2, energyLevel: 8, exercisesDone: 3, exercisesTotal: 3 },
    { date: "Sa", painLevel: 2, energyLevel: 8, exercisesDone: 3, exercisesTotal: 3 },
    { date: "So", painLevel: 2, energyLevel: 8, exercisesDone: 3, exercisesTotal: 3 },
  ],
  uploads: [],
};

export const allPatients: Patient[] = [anna, markus, sonja];

export const supplementLibrary = [
  "Eisen-Bisglycinat",
  "Vitamin D3 + K2",
  "Magnesiumcitrat",
  "Omega-3 (EPA/DHA)",
  "Vitamin B12",
  "Kurkuma + Piperin",
  "Zink",
  "Kollagen-Peptide",
  "Probiotikum",
  "Ashwagandha",
];

export const foodChips = [
  { label: "Haferporridge", tags: ["eisenreich", "laktosefrei"] },
  { label: "Salat + Lachs", tags: ["omega-3", "eisenreich"] },
  { label: "Hähnchen + Reis", tags: ["protein"] },
  { label: "Linseneintopf", tags: ["eisenreich", "protein"] },
  { label: "Smoothie Spinat", tags: ["eisenreich"] },
  { label: "Nüsse", tags: ["omega-3"] },
  { label: "Eier", tags: ["protein"] },
  { label: "Wasser", tags: ["basis"] },
  { label: "Tee", tags: ["basis"] },
  { label: "Obst", tags: ["vitamine"] },
];

export const whatsappMessages = [
  {
    from: "koaly",
    time: "08:00",
    text: "Guten Morgen Anna 🌿 Heute stehen 3 Übungen an (ca. 12 Min). Willst du nach dem Frühstück?",
  },
  { from: "anna", time: "08:12", text: "Ja, pass gut." },
  {
    from: "koaly",
    time: "12:00",
    text: "Kurzes Mittag-Check-in: was gab's zu essen?",
  },
  { from: "anna", time: "12:34", text: "Salat + Lachs" },
  {
    from: "koaly",
    time: "12:34",
    text: "Notiert ✓ Gut kombiniert mit Eisen + Omega-3. Wie fühlst du dich?",
  },
  { from: "anna", time: "12:36", text: "Gut. Rücken nur leichter Zug." },
  {
    from: "koaly",
    time: "19:30",
    text: "Dr. Sommer hat deinen Plan für nächste Woche angepasst. Möchtest du ihn jetzt kurz anschauen?",
  },
];
