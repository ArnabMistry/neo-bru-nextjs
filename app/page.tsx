import GlobalContextMenu from "@/components/GlobalContextMenu"
import Marquee from "@/components/ui/marquee"
import Navbar from "@/components/ui/navbar"
import HeroBg from "@/components/ui/HeroBg"
import { IconCloud } from "@/components/ui/interactive-icon-cloud"
const slugs = [
  "typescript",
  "javascript",
  "dart",
  "java",
  "react",
  "flutter",
  "android",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonaws",
  "postgresql",
  "firebase",
  "nginx",
  "vercel",
  "testinglibrary",
  "jest",
  "cypress",
  "docker",
  "git",
  "jira",
  "github",
  "gitlab",
  "visualstudiocode",
  "androidstudio",
  "sonarqube",
  "figma",
]

export default function Home() {
  return (
      <GlobalContextMenu>
    <div>
      <header className="relative z-50">
      <Navbar />
      </header>
      <HeroBg />
      <div className="relative z-10 flex items-center justify-center mb-5">
        <IconCloud iconSlugs={slugs} />
      </div>
      <Marquee items={["Website bna denge", "Full stack wala website", "website dekhte reh jaoge", "gannn faad website", "mei toh cook krta hu"]} />
      <div className="container mx-auto p-4">
      </div>
    </div>
    </GlobalContextMenu>
  );
}
