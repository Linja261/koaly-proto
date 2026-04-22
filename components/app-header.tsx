"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useViewToggle } from "./view-toggle-context";
import { Button } from "@/components/ui/button";
import { Stethoscope, User } from "lucide-react";

export function AppHeader() {
  const { view, setView } = useViewToggle();
  const router = useRouter();
  const pathname = usePathname();

  const isIntro = pathname === "/" || pathname === "";
  if (isIntro) return null;

  const patientLinks = [
    { href: "/heute", label: "Heute" },
    { href: "/ernaehrung", label: "Ernährung" },
    { href: "/nahrungsergaenzung", label: "NEM" },
    { href: "/verlauf", label: "Verlauf" },
    { href: "/upload", label: "Upload" },
    { href: "/whatsapp", label: "WhatsApp" },
    { href: "/settings", label: "Settings" },
  ];

  const therapistLinks = [
    { href: "/therapeut", label: "Patienten" },
  ];

  const links = view === "patient" ? patientLinks : therapistLinks;

  const handleToggle = () => {
    if (view === "patient") {
      setView("therapist");
      router.push("/therapeut");
    } else {
      setView("patient");
      router.push("/heute");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href={view === "patient" ? "/heute" : "/therapeut"} className="flex items-center gap-2">
          <span className="text-xl">🌿</span>
          <span className="font-semibold tracking-tight">Koaly</span>
          <span className="hidden text-xs text-slate-500 sm:inline">
            · {view === "patient" ? "Patient" : "Therapeut"}
          </span>
        </Link>

        <nav className="hidden gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-1.5 text-sm transition hover:bg-slate-100 ${
                pathname.startsWith(link.href) ? "bg-slate-100 font-medium" : "text-slate-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button
          variant="outline"
          size="sm"
          onClick={handleToggle}
          className="gap-1.5"
        >
          {view === "patient" ? (
            <>
              <Stethoscope className="h-4 w-4" />
              <span className="hidden sm:inline">Therapeut-View</span>
            </>
          ) : (
            <>
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Patient-View</span>
            </>
          )}
        </Button>
      </div>
      <div className="flex gap-1 overflow-x-auto border-t px-2 py-1 md:hidden">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`whitespace-nowrap rounded-md px-3 py-1 text-xs transition hover:bg-slate-100 ${
              pathname.startsWith(link.href) ? "bg-slate-100 font-medium" : "text-slate-600"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
