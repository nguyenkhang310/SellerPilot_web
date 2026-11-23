import "./site.css";
import { AppDemo } from "./sections/AppDemo";
import { Closing } from "./sections/Closing";
import { ExtensionDemo } from "./sections/ExtensionDemo";
import { Features } from "./sections/Features";
import { Flow } from "./sections/Flow";
import { Hero } from "./sections/Hero";
import { LiveControl } from "./sections/LiveControl";
import { Nav } from "./sections/Nav";
import { Platform } from "./sections/Platform";
import { Pricing } from "./sections/Pricing";
import { Security } from "./sections/Security";
import { Statement } from "./sections/Statement";
import { Testimonial } from "./sections/Testimonial";

export function Website() {
  return (
    <div className="sp">
      <Nav />
      <main>
        <Hero />
        <Statement />
        <AppDemo />
        <LiveControl />
        <ExtensionDemo />
        <Platform />
        <Features />
        <Flow />
        <Security />
        <Testimonial />
        <Pricing />
      </main>
      <Closing />
    </div>
  );
}
