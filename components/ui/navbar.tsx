"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-background border-b-4 border-border">

      <div className="px-6 py-4 flex items-center justify-between">
        <div className="text-4xl font-bold tracking-tight">
          ARNAB.TSX
        </div>

        <div className="hidden md:flex gap-4 items-center">
          <Button asChild>
            <Link href="/about">About</Link>
          </Button>

          <Button variant="neutral" asChild>
            <Link href="/projects">Projects</Link>
          </Button>

          <Button asChild>
            <Link href="/github">GitHub</Link>
          </Button>

          <Button variant="neutral" asChild>
            <Link href="/hireme">Hire me</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
