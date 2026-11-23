import { useEffect, useState } from "react";
import { PosterViewer } from "./posters/PosterViewer";
import { Website } from "./site/Website";

// The A3 posters live behind these hashes; everything else is the product website.
const POSTER_HASHES = ["#poster", "#mat-truoc", "#mat-sau"];

function isPosterRoute() {
  return POSTER_HASHES.includes(window.location.hash);
}

export default function App() {
  const [poster, setPoster] = useState(isPosterRoute);

  useEffect(() => {
    const onHashChange = () => setPoster(isPosterRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return poster ? <PosterViewer /> : <Website />;
}
