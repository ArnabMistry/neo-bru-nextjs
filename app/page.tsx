"use client";

import { useState } from "react";
import GlobalContextMenu from "@/components/GlobalContextMenu";
import Marquee from "@/components/ui/marquee";
import Navbar from "@/components/ui/navbar";
import HeroText from "@/components/ui/hero-text";
import Loader from "@/components/Loader";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <GlobalContextMenu>
      {loading ? (
        <Loader onFinish={() => setLoading(false)} />
      ) : (
        <>
          <Navbar />

          <main>
            <HeroText />
            <Marquee
              items={[
                "Website bna denge",
                "Full stack wala website",
                "website dekhte reh jaoge",
                "gannn faad website",
                "mei toh cook krta hu",
              ]}
            />
            <div className="container mx-auto p-4"></div>
          </main>
        </>
      )}
    </GlobalContextMenu>
  );
}
