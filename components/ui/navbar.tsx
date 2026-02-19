// i will be making a neo - brutralism themed mavbar, using the styling and color defined in global.css 
"use client";
import Link from "next/link";
import { useState } from "react";
import {Button} from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-background text-foreground p-4 border-b-black border-b-4">
        <div className="flex items-center justify-between">
            <div className="text-foreground text-4xl font-bold">ARNAB.TSX</div>
            <div className="justify-center gap-4 hidden md:flex">
                {/* todo: add links to the buttons...  plz */}
            <Button asChild><Link href="/about">About</Link></Button>
            <Button variant="neutral" asChild><Link href="/projects">Projects</Link></Button>
            <Button asChild><Link href="/github">GitHub</Link></Button>
            <Button variant="neutral" asChild><Link href="/hireme">Hire me</Link></Button>
            </div>
        </div>
    </nav>
  );
}