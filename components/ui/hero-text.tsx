"use client";
import HeroBg from "./HeroBg";
import { Button } from "@/components/ui/button"
export default function HeroText() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden border-black">
        <HeroBg />
      <div className="absolute top-1/3 left-[10%] w-16 h-16 bg-neo-blue border-4 border-black shadow-hard animate-bounce hidden lg:block rotate-12"></div>

      <div className="absolute bottom-1/3 right-[10%] w-24 h-24 bg-neo-pink rounded-full border-4 border-black shadow-hard hidden lg:block animate-pulse"></div>

      <div className="absolute bottom-10 left-155 text-9xl opacity-10 font-black select-none pointer-events-none">
        SHIP
      </div>
      <div className="absolute bottom-10 left-20 text-9xl opacity-10 font-black select-none pointer-events-none">
        BUILD
      </div>
      <div className="absolute bottom-10 right-20 text-9xl opacity-10 font-black select-none pointer-events-none">
        SCALE
      </div>
      <div className="relative z-10 text-center max-w-5xl">
        <div className="inline-block bg-neo-white border-2 border-black px-4 py-1 mb-6 shadow-hard reveal dark:bg-neo-black">
          <span className="font-mono font-bold">plzz hire me *meow*</span>
        </div>

        <h1 className="text-[13vw] md:text-[10vw] leading-[0.8] font-black uppercase tracking-tighter mb-6 reveal mix-blend-darken">
          FULL STACK<br />
          <span
            className="text-white text-stroke-black"
            style={{ WebkitTextStroke: "3px black" }}
          >
            DEVELOPER
          </span>
        </h1>

        {/* <p className="font-mono text-lg md:text-2xl max-w-2xl mx-auto mb-10 bg-neo-yellow border-2 border-black p-4 shadow-hard reveal rotate-1">
          I build digital products that refuse to be boring. <br />
          <b>React • Python • Java • Node</b>
        </p> */}

        <div className="flex flex-col pt-8 md:flex-row justify-center gap-6 reveal">
          <a
            href="#projects"
            className="bg-black text-white border-2 border-black px-10 py-5 text-xl font-bold shadow-2xl hover:bg-main hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-hover"
          >
            VIEW PROJECTS
          </a>

          <a
            href="/Assets/Resume/arnabresume.pdf"
            download
            className="bg-white text-black border-2 border-black px-10 py-5 text-xl font-bold shadow-hard hover:bg-neo-pink hover:text-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-hover flex items-center justify-center gap-2"
          >
            <i className="ri-download-line"></i> DOWNLOAD CV
          </a>
        </div>
      </div>
    </section>
  );
}
