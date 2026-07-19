import { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full resize-none rounded-xl border border-white/10 bg-white/[0.035] p-4 text-sm text-white outline-none transition",
        "placeholder:text-zinc-600",
        "focus:border-violet-500/60 focus:ring-4 focus:ring-violet-500/10",
        className
      )}
      {...props}
    />
  );
}