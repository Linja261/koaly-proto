import { anna } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { TrainingDetail } from "./training-detail";

export function generateStaticParams() {
  return anna.exercises.map((ex) => ({ id: ex.id }));
}

export default async function TrainingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const exercise = anna.exercises.find((ex) => ex.id === id);
  if (!exercise) notFound();

  return <TrainingDetail exercise={exercise} />;
}
