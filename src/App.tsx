import { useEffect, useState } from "react";
import { Deck } from "./deck/Deck";
import { Presenter } from "./deck/Presenter";
import { PosterViewer } from "./posters/PosterViewer";
import { Website } from "./site/Website";

type Route = "site" | "poster" | "slides" | "presenter";

// Hash routes: A3 posters, the pitch deck (+ presenter view); everything else is the website.
function currentRoute(): Route {
  const hash = window.location.hash;
  if (["#poster", "#mat-truoc", "#mat-sau"].includes(hash)) return "poster";
  if (hash === "#slides" || hash.startsWith("#slides/")) return "slides";
  if (hash === "#presenter" || hash.startsWith("#presenter/")) return "presenter";
  return "site";
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(currentRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (route === "poster") return <PosterViewer />;
  if (route === "slides") return <Deck />;
  if (route === "presenter") return <Presenter />;
  return <Website />;
}
