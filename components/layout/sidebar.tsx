  "use client";

  import Link from "next/link";
  import { usePathname } from "next/navigation";
  import {
    Bot,
    Cable,
    Crosshair,
    Database,
    LayoutDashboard,
    Megaphone,
    Search,
    Settings,
    Workflow,
  } from "lucide-react";

  import { cn } from "@/lib/utils";
  import Image from "next/image";

  import { ListTodo } from "lucide-react";

  const navigation = [
    {
      name: "Dashboard",
      href: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Lead Search",
      href: "/lead-finder",
      icon: Search,
    },
    {
      name: "URL Scraper",
      href: "/scraper",
      icon: Crosshair,
    },
    {
      name: "Lead Discovery",
      href: "/discovery",
      icon: Search,
    },
    {
      name: "Scraping Jobs",
      href: "/jobs",
      icon: ListTodo,
    },
    {
      name: "Leads",
      href: "/leads",
      icon: Database,
    },
    {
      name: "Campaigns",
      href: "/campaigns",
      icon: Megaphone,
    },
    {
      name: "Automations",
      href: "/automations",
      icon: Workflow,
    },
    {
      name: "Integrations",
      href: "/integrations",
      icon: Cable,
    },
    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ];

  export function Sidebar() {
    const pathname = usePathname();

    return (
   <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-white/[0.06] bg-[#090b12] lg:block">
        <div className="flex h-full flex-col">
          <div className="px-6 pt-6 pb-5">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpg"
                alt="LeadForge AI"
                width={54}
                height={54}
                className="
          rounded-2xl
          object-contain
        "
                priority
              />

              <div className="min-w-0">
                <h1
                  className="
            text-[20px]
            font-black
            tracking-tight
            leading-none
            text-white
          "
                  style={{
                    fontFamily: "Space Grotesk, Outfit, sans-serif",
                  }}
                >
                  LeadForge AI
                </h1>

                <p
                  className="
            mt-1
            text-[13px]
            font-medium
            tracking-wide
            text-zinc-500
          "
                >
                  Lead Intelligence
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1 px-3">
            {navigation.map((item) => {
              const Icon = item.icon;

              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                    active
                      ? "bg-violet-500/10 text-violet-400"
                      : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200",
                  )}
                >
                  <Icon className="size-[18px]" />

                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="p-4">
            <div className="rounded-2xl border border-violet-500/10 bg-violet-500/[0.06] p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <Bot className="size-4 text-violet-400" />
                AI Credits
              </div>

              <p className="mt-2 text-xs text-zinc-500">
                8,420 credits remaining
              </p>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full w-[72%] rounded-full bg-violet-500" />
              </div>
            </div>
          </div>
        </div>
      </aside>
    );
  }
