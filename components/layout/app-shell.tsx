import { ReactNode } from "react";

import { Header } from "@/components/header/header";
import { Sidebar } from "@/components/layout/sidebar";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#07090f]">
      <Sidebar />

      <div className="lg:pl-64">
        <Header />

        <main className="p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}