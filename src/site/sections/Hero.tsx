import { heroScreens } from "../content";
import { Phone } from "../Devices";
import { useScrollProgress } from "../scroll";

const positions = ["left", "center", "right"] as const;

export function Hero() {
  const ref = useScrollProgress<HTMLElement>("sticky");

  return (
    <section ref={ref} className="sp-hero" id="top" aria-labelledby="hero-title">
      <div className="sp-hero__sticky">
        <div className="sp-hero__band" aria-hidden="true" />

        <div className="sp-hero__copy">
          <p className="sp-kicker">Trợ lý AI cho nhà bán hàng trên sàn TMĐT</p>
          <h1 id="hero-title" className="sp-hero__wordmark">
            Seller<span>Pilot</span>
          </h1>
          <p className="sp-hero__tagline">
            Bán hàng trên sàn, chỉ bằng một <span className="sp-bubble">cuộc trò chuyện.</span>
          </p>
          <div className="sp-hero__actions">
            <a className="sp-btn sp-btn--dark" href="#app">
              Xem demo
            </a>
            <a className="sp-btn sp-btn--ghost" href="#tinh-nang">
              8 tính năng
            </a>
          </div>
        </div>

        <div className="sp-hero__phones">
          {heroScreens.map((screen, i) => (
            <figure key={screen.src} className={`sp-hero__phone sp-hero__phone--${positions[i]}`}>
              <Phone>
                <img src={screen.src} alt={screen.alt} draggable={false} />
              </Phone>
              <figcaption>
                <span>0{i + 1}</span>
                {screen.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
