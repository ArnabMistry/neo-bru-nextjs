import GlobalContextMenu from "@/components/GlobalContextMenu"
import Marquee from "@/components/ui/marquee"
import Navbar from "@/components/ui/navbar"
import HeroBg from "@/components/ui/HeroBg"
export default function Home() {
  return (
      <GlobalContextMenu>
    <div>
      <header className="relative z-50">
      <Navbar />
      </header>
      <HeroBg />
      <Marquee items={["Website bna denge", "Full stack wala website", "website dekhte reh jaoge", "gannn faad website", "mei toh cook krta hu"]} />
      <div className="container mx-auto p-4">
      </div>
    </div>
    </GlobalContextMenu>
  );
}
