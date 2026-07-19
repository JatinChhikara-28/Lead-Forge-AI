import { Sparkles } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-10 items-center justify-center rounded-xl bg-violet-600 shadow-lg shadow-violet-600/20">
        <Sparkles className="size-5 text-white" />
      </div>

      <div>
        <p className="font-semibold tracking-tight text-white">
          LeadForge AI
        </p>

        <p className="text-xs text-zinc-600">
          Lead Intelligence
        </p>
      </div>
    </div>
  );
}