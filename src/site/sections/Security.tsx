import type { CSSProperties } from "react";
import { securityLayers } from "../content";
import { SellerPilotLogo } from "../Devices";
import { useScrollProgress } from "../scroll";

/** Exploded 3D stack: the four security layers separate as the section scrolls. */
export function Security() {
  const ref = useScrollProgress<HTMLElement>("sticky");

  return (
    <section ref={ref} className="sp-security" id="bao-mat" aria-labelledby="security-title">
      <div className="sp-security__sticky">
        <div className="sp-wrap sp-security__grid">
          <div className="sp-security__copy">
            <p className="sp-kicker">Kiến trúc bảo mật</p>
            <h2 id="security-title" className="sp-display sp-h2">
              4 lớp <em>bảo vệ.</em>
            </h2>
            <p className="sp-lead">
              Mọi yêu cầu đi qua 4 lớp kiểm soát trước khi chạm tới AI. Kẻ lạ bị chặn ngay từ lớp 1
              và 2.
            </p>
            <ol className="sp-security__list">
              {securityLayers.map((layer, i) => (
                <li key={layer.n} style={{ "--i": i } as CSSProperties}>
                  <span>{layer.n}</span>
                  <div>
                    <strong>{layer.title}</strong>
                    <small>{layer.desc}</small>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="sp-stack" aria-hidden="true">
            <div className="sp-stack__inner">
              {securityLayers.map((layer, i) => (
                <div
                  key={layer.n}
                  className={`sp-layer sp-layer--${i + 1}`}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="sp-layer__num">{layer.n}</span>
                  <span className="sp-layer__title">{layer.title}</span>
                  {i === securityLayers.length - 1 && (
                    <SellerPilotLogo className="sp-layer__logo" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
