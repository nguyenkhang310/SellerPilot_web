import type { CSSProperties } from "react";
import { SellerPilotLogo } from "../../site/Devices";
import { d, Frame, Logos, Title } from "../Frame";

const plans = [
  {
    name: "Gói Lite",
    price: "35.000",
    items: ["150 lượt AI/tháng", "1 shop"],
  },
  {
    name: "Gói Standard",
    price: "149.000",
    items: ["600 lượt AI/tháng", "Đăng bán từ ảnh"],
  },
  {
    name: "Gói Ultimate",
    price: "299.000",
    items: ["2.000 lượt AI/tháng", "Đa shop, Live Control"],
    featured: true,
  },
];

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function RevenueSlide() {
  return (
    <Frame section="Kinh doanh">
      <div className="dk-revenue">
        <div className="dk-revenue__head">
          <Title>
            Mô hình <em>doanh thu</em>
          </Title>
          <p className="dk-trial dk-in" style={d(2)}>
            Dùng thử 3 tháng <strong>0đ</strong>
          </p>
        </div>
        <div className="dk-plans">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`dk-plan dk-in${plan.featured ? " dk-plan--featured" : ""}`}
              style={d(3 + i)}
            >
              <p className="dk-plan__name">{plan.name}</p>
              <p className="dk-plan__price">
                {plan.price}
                <small>đ/tháng</small>
              </p>
              <ul>
                {plan.items.map((item) => (
                  <li key={item}>
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <dl className="dk-unit dk-in" style={d(6)}>
          <div>
            <dt>ARPU</dt>
            <dd>133.400đ/shop</dd>
          </div>
          <div>
            <dt>Lãi gộp</dt>
            <dd>107.200đ/shop</dd>
          </div>
          <div>
            <dt>Biên lãi gộp</dt>
            <dd>80,4%</dd>
          </div>
        </dl>
      </div>
    </Frame>
  );
}

const comparison: { feature: string; others: [boolean, boolean] }[] = [
  { feature: "Điều khiển bằng giọng nói (Live Control)", others: [false, false] },
  { feature: "Tự thống kê hiệu quả sử dụng", others: [false, false] },
  { feature: "Chat tiếng Việt, hiểu cả tiếng lóng", others: [false, false] },
  { feature: "Chống ghi trùng, ghi đè dữ liệu", others: [false, false] },
  { feature: "Đăng bán từ hình ảnh, tối ưu SEO", others: [false, false] },
  { feature: "Tự hỏi lại khi thiếu thông tin", others: [false, false] },
  { feature: "Báo cáo, biểu đồ ngay trong chat", others: [false, false] },
  { feature: "Liên kết nhiều gian hàng", others: [true, true] },
];

function Mark({ on }: { on: boolean }) {
  return on ? (
    <span className="dk-mark dk-mark--yes" aria-label="Có">
      <Check />
    </span>
  ) : (
    <span className="dk-mark dk-mark--no" aria-label="Không">
      —
    </span>
  );
}

export function AdvantageSlide() {
  return (
    <Frame section="Kinh doanh">
      <div className="dk-advantage">
        <Title>
          Lợi thế <em>cạnh tranh</em>
        </Title>
        <table className="dk-table dk-in" style={d(2)}>
          <thead>
            <tr>
              <th scope="col">Tính năng</th>
              <th scope="col" className="is-us">
                SellerPilot
              </th>
              <th scope="col">KiotViet</th>
              <th scope="col">Sapo</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row, i) => (
              <tr key={row.feature} className="dk-in" style={d(3 + i * 0.5)}>
                <th scope="row">{row.feature}</th>
                <td className="is-us">
                  <Mark on />
                </td>
                <td>
                  <Mark on={row.others[0]} />
                </td>
                <td>
                  <Mark on={row.others[1]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

const phases = [
  { when: "Tháng 1–3", name: "Ra mắt MVP", item: "Chrome Extension và App" },
  { when: "Tháng 4–6", name: "Pháp lý và chuyển đổi", item: "Ra mắt 3 gói trả phí" },
  { when: "Tháng 7–12", name: "Tăng tốc", item: "Hoàn vốn tháng 10, đạt 270 shop" },
];

const trial = [
  { who: "200 shop đầu", what: "Miễn phí 3 tháng" },
  { who: "Shop 201–350", what: "Dùng thử 1 tháng" },
  { who: "Từ shop 351", what: "Dùng thử 14 ngày" },
];

export function StrategySlide() {
  return (
    <Frame section="Triển khai">
      <div className="dk-strategy">
        <Title>
          Chiến lược triển khai <em>và phát triển</em>
        </Title>

        <div className="dk-strategy__grid">
          <section className="dk-strategy__go">
            <h3 className="dk-in" style={d(2)}>
              Thu hút khách hàng
            </h3>
            <div className="dk-card dk-in" style={d(3)}>
              <span className="dk-card__num">1</span>
              <strong>Video ngắn TikTok, Reels</strong>
            </div>
            <div className="dk-card dk-in" style={d(4)}>
              <span className="dk-card__num">2</span>
              <strong>Dùng thử có kiểm soát</strong>
              <dl className="dk-trial-table">
                {trial.map((row) => (
                  <div key={row.who}>
                    <dt>{row.who}</dt>
                    <dd>{row.what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="dk-strategy__road">
            <h3 className="dk-in" style={d(2)}>
              Lộ trình năm 1
            </h3>
            <ol className="dk-timeline">
              {phases.map((phase, i) => (
                <li key={phase.name} className="dk-in" style={d(3 + i)}>
                  <span className="dk-timeline__dot" />
                  <p className="dk-timeline__when">{phase.when}</p>
                  <strong>{phase.name}</strong>
                  <p className="dk-timeline__item">{phase.item}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <p className="dk-strategy__year2 dk-in" style={d(7)}>
          <span>Năm 2</span>
          Mở rộng TikTok Shop và Lazada, doanh thu <strong>672,34 triệu</strong>
        </p>
      </div>
    </Frame>
  );
}

const allocation = [
  { name: "Marketing", amount: "12 tr", share: 30 },
  { name: "Trial 200 shop", amount: "9 tr", share: 22.5 },
  { name: "Server, AI & Voice", amount: "8 tr", share: 20 },
  { name: "Pháp lý & bảo mật", amount: "6 tr", share: 15 },
  { name: "Dev Store & dự phòng", amount: "5 tr", share: 12.5 },
];

const milestones = [
  { when: "Tháng 4", value: "56 shop", desc: "Hòa vốn giai đoạn 1" },
  { when: "Tháng 10", value: "Hoàn vốn", desc: "Toàn dự án" },
  { when: "Năm 2", value: "180,1%", desc: "ROI dự kiến/năm" },
];

const unit = [
  { label: "ARPU", value: "133.400đ" },
  { label: "Biến phí", value: "26.200đ" },
  { label: "Lãi gộp", value: "107.200đ" },
  { label: "Tỷ lệ lãi gộp", value: "80,4%" },
];

const fmtShare = (n: number) => `${String(n).replace(".", ",")}%`;

export function FinanceSlide() {
  return (
    <Frame section="Tài chính">
      <div className="dk-finance">
        <Title>
          Kế hoạch tài chính <em>và kêu gọi đầu tư</em>
        </Title>

        <div className="dk-finance__grid">
          <div className="dk-ask dk-pop" style={d(2)}>
            <span>Vốn đầu tư</span>
            <strong>40 triệu</strong>
            <em>20% cổ phần</em>
            <small>Định giá sau đầu tư: 200 triệu</small>
          </div>

          <div className="dk-alloc">
            <h3 className="dk-in" style={d(3)}>
              Phân bổ vốn
            </h3>
            <ul>
              {allocation.map((row, i) => (
                <li key={row.name} className="dk-in" style={d(3 + i * 0.6)}>
                  <div>
                    <strong>{row.name}</strong>
                    <span>
                      {row.amount}, {fmtShare(row.share)}
                    </span>
                  </div>
                  <span className="dk-alloc__track">
                    <span style={{ "--w": row.share / 30, "--d": 4 + i * 0.6 } as CSSProperties} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="dk-milestones">
            <h3 className="dk-in" style={d(5)}>
              Hiệu quả dự kiến
            </h3>
            <ol>
              {milestones.map((m, i) => (
                <li key={m.when} className="dk-in" style={d(6 + i)}>
                  <span>{m.when}</span>
                  <strong>{m.value}</strong>
                  <small>{m.desc}</small>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <dl className="dk-unit dk-unit--four dk-in" style={d(9)}>
          {unit.map((u) => (
            <div key={u.label}>
              <dt>{u.label}</dt>
              <dd>{u.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Frame>
  );
}

const feedback = [
  { title: "Khó khăn", text: "Thiếu thời gian, bài đăng còn sơ sài" },
  { title: "Ấn tượng nhất", text: "AI viết mô tả, thiết kế bài đăng từ ảnh" },
  { title: "Về giá", text: "Hợp lý, dễ tiếp cận" },
  { title: "Sau demo", text: "Xin liên hệ, đồng ý dùng thử" },
];

export function FeedbackSlide() {
  return (
    <Frame section="Phản hồi">
      <div className="dk-feedback">
        <Title>
          Phản hồi khách hàng <em>tiềm năng</em>
        </Title>

        <div className="dk-feedback__grid">
          <figure className="dk-feedback__person dk-in" style={d(2)}>
            <img src="/slides/feedback-interview.jpg" alt="Buổi phỏng vấn khách hàng Hoàng Long" />
            <figcaption>
              <strong>Hoàng Long</strong>
              <span>Bán phụ kiện điện thoại trên Shopee</span>
            </figcaption>
          </figure>

          <ol className="dk-feedback__cards">
            {feedback.map((card, i) => (
              <li key={card.title} className="dk-in" style={d(3 + i)}>
                <h3>
                  <span>0{i + 1}</span>
                  {card.title}
                </h3>
                <p>{card.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Frame>
  );
}

export function ThanksSlide() {
  return (
    <div className="dk-frame dk-frame--dark dk-thanks">
      <header className="dk-top">
        <Logos onDark />
      </header>
      <div className="dk-thanks__inner">
        <SellerPilotLogo className="dk-thanks__logo dk-pop" />
        <h2 className="dk-thanks__title dk-in" style={d(1)}>
          Cảm ơn Hội đồng
          <br />
          <em>đã lắng nghe!</em>
        </h2>
        <p className="dk-thanks__tagline dk-in" style={d(2)}>
          Bán hàng trên sàn, chỉ bằng <em>một cuộc trò chuyện</em>
        </p>
        <p className="dk-thanks__team dk-in" style={d(3)}>
          Nhóm ShipCODE, Trường ĐH Công nghệ Kỹ thuật TP.HCM
        </p>
      </div>
      <div className="dk-thanks__band" aria-hidden="true" />
    </div>
  );
}
