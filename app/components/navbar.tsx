"use client";

import Link from "next/link";
import { Button } from "@/app/components/ui/button";

export function Navbar() {
  return (
    <header className="w-full border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-orange-500">✺</span>
          <span>Sheffield Usrah</span>
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="/" className="text-foreground">
            Home
          </Link>
          <Link href="/campaign">News</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* CTA */}
        <Button variant="outline" className="rounded-full">
          Get Involved
        </Button>
      </div>
    </header>
  );
}
