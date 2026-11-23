import { Reveal } from "../Reveal";

// From the deck's "Kiến trúc kết nối đa sàn" slide.
export function Platform() {
  return (
    <section className="sp-platform" aria-labelledby="platform-title">
      <div className="sp-wrap">
        <Reveal className="sp-platform__head">
          <p className="sp-kicker">Kiến trúc kết nối đa sàn</p>
          <h2 id="platform-title" className="sp-display sp-h2">
            Một lõi AI. <em>Hai cách dùng.</em>
          </h2>
        </Reveal>

        <Reveal className="sp-flowmap" delay={120}>
          <div className="sp-flowmap__col">
            <div className="sp-node">
              <strong>App</strong>
              <span>Điện thoại</span>
            </div>
            <div className="sp-node">
              <strong>Extension</strong>
              <span>Chrome</span>
            </div>
          </div>
          <span className="sp-flowmap__link" aria-hidden="true" />
          <div className="sp-node sp-node--core">
            <strong>Core Service</strong>
            <span>Chat · Tư vấn · Bán hàng</span>
          </div>
          <span className="sp-flowmap__link" aria-hidden="true" />
          <div className="sp-flowmap__col">
            <div className="sp-node">
              <strong>UTE MALL</strong>
              <span className="sp-node__status sp-node__status--live">Đang sử dụng</span>
            </div>
            <div className="sp-node sp-node--next">
              <strong>Shopee</strong>
              <span className="sp-node__status">Tích hợp sau</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
