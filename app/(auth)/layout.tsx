import { Sparkles } from "lucide-react";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-6">
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="mb-2 flex items-center gap-2">
          <Sparkles className="size-6 text-primary" aria-hidden="true" />
          <span className="text-headline-lg font-bold text-primary">
            CareerForge AI
          </span>
        </div>
        <p className="text-body-md text-on-surface-variant">
          Systematic Career Advancement
        </p>
      </div>
      {children}
    </div>
  );
}
