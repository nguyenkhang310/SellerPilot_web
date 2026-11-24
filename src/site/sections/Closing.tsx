import { SellerPilotLogo } from "../Devices";
import { Reveal } from "../Reveal";

export function Closing() {
  return (
    <>
      <section className="sp-closing" aria-labelledby="closing-title">
        <Reveal className="sp-wrap sp-closing__inner">
          <SellerPilotLogo className="sp-closing__logo" />
          <h2 id="closing-title" className="sp-closing__title">
            Bán hàng trên sàn,
            <br />
            chỉ bằng một <span className="sp-bubble">cuộc trò chuyện.</span>
          </h2>
          <div className="sp-closing__actions">
            <a className="sp-btn sp-btn--dark" href="#app">
              Xem lại demo
            </a>
            <a className="sp-btn sp-btn--ghost" href="#slides">
              Slide thuyết trình
            </a>
            <a className="sp-btn sp-btn--ghost" href="#poster">
              Xem poster A3
            </a>
          </div>
        </Reveal>
      </section>

      <footer className="sp-footer">
        <div className="sp-wrap sp-footer__inner">
          <div className="sp-footer__logos">
            <img
              src="/assets/hcmute-logo.png"
              alt="HCM-UTE – Trường Đại học Công nghệ Kỹ thuật TP. Hồ Chí Minh"
              width="1603"
              height="1941"
            />
            <span aria-hidden="true" />
            <img src="/assets/shipcode-logo.png" alt="ShipCODE" width="1254" height="1254" />
          </div>
          <p className="sp-footer__meta">
            <strong>SellerPilot · Nhóm ShipCODE</strong>
            <span>Trường Đại học Công nghệ Kỹ thuật TP. Hồ Chí Minh</span>
          </p>
          <p className="sp-footer__motto">Nhân bản · Sáng tạo · Hội nhập</p>
        </div>
      </footer>
    </>
  );
}
