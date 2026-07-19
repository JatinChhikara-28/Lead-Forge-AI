"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

interface DropdownMenuContextValue {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const DropdownMenuContext = React.createContext<DropdownMenuContextValue | null>(null);

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen }}>
      <div className="relative inline-block">{children}</div>
    </DropdownMenuContext.Provider>
  );
}

export function DropdownMenuTrigger({
  children,
  asChild,
  ...props
}: React.HTMLAttributes<HTMLElement> & { asChild?: boolean; children?: React.ReactNode }) {
  const context = React.useContext(DropdownMenuContext);

  if (!context) return null;

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    context.setOpen((value) => !value);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement, {
      ...props,
      onClick: (event: React.MouseEvent<HTMLElement>) => {
        const childOnClick = (children as React.ReactElement).props?.onClick;
        if (typeof childOnClick === "function") {
          childOnClick(event);
        }
        handleClick(event);
      },
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}

export function DropdownMenuContent({
  children,
  className,
  align = "end",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { align?: "start" | "end" | "center" }) {
  const context = React.useContext(DropdownMenuContext);

  if (!context?.open) return null;

  const alignment = align === "start" ? "left-0" : align === "center" ? "left-1/2 -translate-x-1/2" : "right-0";

  return createPortal(
    <div className="fixed inset-0 z-50" onClick={() => context.setOpen(false)}>
      <div
        className={cn(
          "absolute min-w-48 rounded-xl border border-white/10 bg-zinc-950 p-2 shadow-xl",
          alignment,
          className
        )}
        onClick={(event) => event.stopPropagation()}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

export function DropdownMenuItem({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "flex w-full items-center rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
