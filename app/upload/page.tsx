"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { anna } from "@/lib/mock-data";
import { FileText, Upload, Check, Shield } from "lucide-react";

export default function UploadPage() {
  const [uploads, setUploads] = useState(anna.uploads);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleMockUpload = (name?: string) => {
    const mockName = name ?? `Blutbild_${new Date().toISOString().slice(0, 7)}.pdf`;
    const newUpload = {
      name: mockName,
      uploadedAt: "gerade eben",
      type: "Blutbild",
    };
    setUploads((prev) => [newUpload, ...prev]);
    toast.success("Dokument hochgeladen", {
      description: `${mockName} steht Dr. Sommer zur Verfügung.`,
    });
  };

  return (
    <div className="mx-auto max-w-xl space-y-5 px-4 py-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">Dokumente</div>
        <h1 className="text-2xl font-semibold tracking-tight">Upload</h1>
        <p className="mt-1 text-sm text-slate-600">
          Lade Blutbilder, Befunde oder MRT-Berichte hoch. Dr. Sommer kann damit deinen Plan präziser anpassen.
        </p>
      </div>

      <Card>
        <CardContent className="p-5">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const file = e.dataTransfer.files[0];
              handleMockUpload(file?.name);
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-8 text-center transition ${
              isDragging
                ? "border-emerald-500 bg-emerald-50"
                : "border-slate-300 hover:border-slate-400"
            }`}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
              <Upload className="h-5 w-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm font-medium">Datei hierher ziehen oder klicken</p>
              <p className="text-xs text-slate-500">PDF, JPG, PNG · max. 10 MB</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={(e) => handleMockUpload(e.target.files?.[0]?.name)}
            />
            <Button variant="outline" size="sm" className="pointer-events-none">
              Durchsuchen
            </Button>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
            <p>
              Gesundheitsdaten sind besonders schützenswert. In der echten App: End-zu-End-verschlüsselt,
              DSGVO-konform, nur Dr. Sommer und du haben Zugriff.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <h2 className="mb-3 font-semibold">Deine Dokumente</h2>
          {uploads.length === 0 ? (
            <p className="text-sm text-slate-500">Noch nichts hochgeladen.</p>
          ) : (
            <div className="space-y-2">
              {uploads.map((u) => (
                <div
                  key={u.name + u.uploadedAt}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100">
                    <FileText className="h-5 w-5 text-sky-700" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{u.name}</div>
                    <div className="text-xs text-slate-500">{u.uploadedAt}</div>
                  </div>
                  <Badge variant="secondary">{u.type}</Badge>
                  <Check className="h-4 w-4 text-emerald-600" />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
