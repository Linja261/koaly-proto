import { allPatients } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { PatientDetail } from "./patient-detail";

export function generateStaticParams() {
  return allPatients.map((p) => ({ id: p.id }));
}

export default async function PatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const patient = allPatients.find((p) => p.id === id);
  if (!patient) notFound();

  return <PatientDetail patient={patient} />;
}
