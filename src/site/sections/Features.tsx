import type { CSSProperties } from "react";
import { features } from "../../content/features";
import { SellerPilotLogo } from "../Devices";
import { useReveal } from "../scroll";

function FeatureItem({ feature, index }: { feature: (typeof features)[number]; index: number }) {
  const ref = useReveal<HTMLLIElement>(0.35);
  return (
    <li
      ref={ref}
      className={`sp-feat sp-feat--${feature.speaker}`}
      style={{ "--delay": `${(index % 2) * 120}ms` } as CSSProperties}
    >
      <span className="sp-feat__num" aria-hidden="true">
        {feature.n}
      </span>
      <div className="sp-feat__body">
        <h3>{feature.title}</h3>
        <p>{feature.desc}</p>
        <div className="sp-feat__chat">
          {feature.speaker === "ai" && <SellerPilotLogo className="sp-feat__avatar" />}
          <span className="sp-feat__typing" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <q className="sp-feat__bubble">{feature.bubble}</q>
        </div>
      </div>
    </li>
  );
}

export function Features() {
  const headRef = useReveal<HTMLDivElement>();
  return (
    <section className="sp-features" id="tinh-nang" aria-labelledby="features-title">
      <div className="sp-wrap">
        <div ref={headRef} className="sp-reveal sp-features__head">
          <h2 id="features-title" className="sp-display sp-h1">
            Chat là <em>xong.</em>
          </h2>
          <p className="sp-features__lead">
            <span className="sp-chip">8 tính năng</span>, một khung chat.
          </p>
        </div>
        <ol className="sp-thread">
          {features.map((feature, i) => (
            <FeatureItem key={feature.n} feature={feature} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
