import { useEffect, useState } from "react";
import { BackPoster } from "./BackPoster";
import { FrontPoster } from "./FrontPoster";

type Side = "front" | "back";

const sides: Record<Side, { label: string; hash: string; file: string }> = {
  front: {
    label: "Mặt trước",
    hash: "#mat-truoc",
    file: "/downloads/SellerPilot-Poster-A3-mat-truoc-300dpi",
  },
  back: {
    label: "Mặt sau",
    hash: "#mat-sau",
    file: "/downloads/SellerPilot-Poster-A3-mat-sau-300dpi",
  },
};

function sideFromHash(): Side {
  return window.location.hash === sides.back.hash ? "back" : "front";
}

export function PosterViewer() {
  const [side, setSide] = useState<Side>(sideFromHash);

  useEffect(() => {
    const onHashChange = () => setSide(sideFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const current = sides[side];

  return (
    <main className="page">
      <nav className="toolbar" aria-label="Điều khiển poster">
        <div className="toolbar__tabs" role="tablist">
          {(Object.keys(sides) as Side[]).map((key) => (
            <a
              key={key}
              href={sides[key].hash}
              role="tab"
              aria-selected={side === key}
              className={side === key ? "is-active" : undefined}
            >
              {sides[key].label}
            </a>
          ))}
        </div>
        <a className="toolbar__back" href="#top">
          ← Trang web
        </a>
        <div className="toolbar__downloads">
          <span>Tải A3 · 300 dpi</span>
          <a href={`${current.file}.png`} download>
            PNG
          </a>
          <a href={`${current.file}.jpg`} download>
            JPG
          </a>
        </div>
      </nav>
      <div className="poster-sheet">{side === "front" ? <FrontPoster /> : <BackPoster />}</div>
    </main>
  );
}
