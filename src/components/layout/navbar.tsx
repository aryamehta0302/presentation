"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const navLinks = [
  { title: "How It Works", href: "/how-it-works" },
  { title: "Domains", href: "/domains" },
  { title: "Leadership", href: "/leadership" },
  { title: "Universities", href: "/partnerships" },
  { title: "Dashboards", href: "/dashboards" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-20 items-center justify-between px-8 backdrop-blur-xl bg-white/70 border-b border-black/[0.05]">
      <Link href="/" className="flex items-center">
        <div className="relative w-48 h-12 flex items-center justify-start">
          <Image 
            src="/dezai main logo white bg.png" 
            alt="DEZAI Club & Labs Main Logo" 
            fill 
            className="object-contain object-left"
            priority
          />
        </div>
      </Link>

      <nav className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            className={cn(
              "text-[15px] font-medium transition-colors hover:text-indigo-600",
              pathname === link.href ? "text-indigo-600" : "text-slate-600"
            )}
          >
            {link.title}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <Link 
          href="/contact"
          className="hidden md:inline-flex h-10 items-center justify-center rounded-full bg-slate-900 px-6 text-[15px] font-medium text-white transition-all hover:bg-indigo-600 shadow-sm"
        >
          Join Network
        </Link>
      </div>
    </header>
  );
}
