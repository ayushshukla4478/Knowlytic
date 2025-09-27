import MainLayout from "@/layout/MainLayout";
import { useLocation } from "react-router-dom";

export default function Placeholder({ title }: { title?: string }) {
  const loc = useLocation();
  const label = title || loc.pathname.replace("/", "").replace(/\b\w/g, (c) => c.toUpperCase()) || "Page";
  return (
    <MainLayout>
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-2xl border border-border/70 bg-foreground/5 p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold">{label}</h1>
          <p className="mt-2 text-foreground/70">This page is ready to be customized. Prompt me to fill it in.</p>
        </div>
      </div>
    </MainLayout>
  );
}
