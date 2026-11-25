import type { CSSProperties } from "react";
import { SellerPilotLogo } from "../../site/Devices";
import { useDeck } from "../DeckContext";
import { DeckVideo } from "../DeckVideo";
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
      -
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

const roadmap = [
  {
    when: "Tháng 1-3",
    name: "Ra mắt và kiểm chứng",
    items: ["Chrome Extension và App MVP", "Tối ưu hiệu suất"],
    kpi: "6 tr",
    unit: "doanh thu mục tiêu/tháng",
  },
  {
    when: "Tháng 4-6",
    name: "Pháp lý và chuyển đổi",
    items: ["Đăng ký kinh doanh, bảo mật Open API", "Ra mắt 3 gói 35K, 149K, 299K"],
    kpi: "≥70%",
    unit: "chuyển đổi sang trả phí",
  },
  {
    when: "Tháng 7-12",
    name: "Tăng tốc",
    items: ["100% Open API", "Hoàn vốn vào tháng 10"],
    kpi: "270",
    unit: "shop cuối năm 1",
  },
  {
    when: "Năm 2",
    name: "Mở rộng đa sàn",
    items: ["TikTok Shop và Lazada", "Trung bình 420 shop/tháng"],
    kpi: "672 tr",
    unit: "doanh thu năm 2",
    future: true,
  },
];

const trialTiers = [
  { who: "200 shop đầu", what: "Miễn phí 3 tháng", flex: 4 },
  { who: "Shop 201-350", what: "Dùng thử 1 tháng", flex: 3 },
  { who: "Từ shop 351", what: "14 ngày hoặc chờ", flex: 2.4 },
];

export function StrategySlide() {
  return (
    <Frame section="Triển khai">
      <div className="dk-strategy">
        <Title>
          Chiến lược triển khai <em>và phát triển</em>
        </Title>

        <ol className="dk-road">
          {roadmap.map((step, i) => (
            <li
              key={step.when}
              className={`dk-road__step dk-in${step.future ? " is-future" : ""}`}
              style={d(2 + i * 0.7)}
            >
              <span className="dk-road__dot" aria-hidden="true" />
              <p className="dk-road__when">{step.when}</p>
              <strong className="dk-road__name">{step.name}</strong>
              <ul>
                {step.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="dk-road__kpi">
                {step.kpi}
                <small>{step.unit}</small>
              </p>
            </li>
          ))}
        </ol>

        <div className="dk-go">
          <section className="dk-go__promo dk-in" style={d(5)}>
            <h3>Quảng bá</h3>
            <strong>Video ngắn TikTok, Reels</strong>
            <p>Demo trước và sau, điều khiển bằng giọng nói, seeding cộng đồng người bán</p>
          </section>

          <section className="dk-go__trial dk-in" style={d(5.6)}>
            <h3>
              Dùng thử có kiểm soát <span>ngân sách 9 triệu</span>
            </h3>
            <div className="dk-tiers">
              {trialTiers.map((tier, i) => (
                <div key={tier.who} style={{ flex: tier.flex } as CSSProperties}>
                  <span className={`dk-tiers__bar dk-tiers__bar--${i}`} />
                  <strong>{tier.who}</strong>
                  <small>{tier.what}</small>
                </div>
              ))}
            </div>
          </section>

          <section className="dk-go__year dk-in" style={d(6.2)}>
            <h3>Kết quả năm 1</h3>
            <dl>
              <div>
                <dt>Doanh thu</dt>
                <dd>186,09 tr</dd>
              </div>
              <div>
                <dt>EBIT</dt>
                <dd>65,54 tr</dd>
              </div>
            </dl>
          </section>
        </div>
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

const findings = [
  {
    title: "Khó khăn hiện tại",
    text: "Bận học, bài đăng còn sơ sài, đăng bán và quản lý doanh thu rườm rà",
  },
  {
    title: "Tính năng ấn tượng",
    text: "AI tự viết mô tả, thiết kế bài đăng từ hình ảnh, lưu nháp để chỉnh sửa",
  },
  {
    title: "Đánh giá mức giá",
    text: "Standard 149.000đ, Ultimate 299.000đ: hợp lý, dễ tiếp cận",
  },
  {
    title: "Phản hồi sau demo",
    text: "Chủ động xin thông tin liên hệ, đồng ý dùng thử",
  },
];

export function FeedbackSlide() {
  const { index, total } = useDeck();
  return (
    <div className="dk-frame dk-frame--dark dk-interview">
      <header className="dk-top">
        <Logos onDark />
        <span className="dk-section">Phản hồi</span>
      </header>

      <h2 className="dk-title dk-interview__title dk-in" style={d(1)}>
        Phản hồi khách hàng <em>tiềm năng</em>
      </h2>

      <figure className="dk-interview__film dk-in" style={d(2)}>
        <div className="dk-interview__video">
          <DeckVideo
            src="/media/clips/feedback-interview.mp4"
            poster="/media/clips/feedback-interview-poster.jpg"
            label="Phỏng vấn khách hàng Hoàng Long"
            loop
          />
        </div>
        <figcaption>
          <strong>Hoàng Long</strong>
          <span>Sinh viên ngành TMĐT, bán phụ kiện điện thoại trên Shopee</span>
        </figcaption>
      </figure>

      <ol className="dk-interview__findings">
        {findings.map((item, i) => (
          <li key={item.title} className="dk-in" style={d(3 + i * 0.5)}>
            <span>0{i + 1}</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <footer className="dk-foot">
        <span />
        <span className="dk-page">
          {String(index + 1).padStart(2, "0")}
          <i> / {String(total).padStart(2, "0")}</i>
        </span>
      </footer>
    </div>
  );
}

export function ThanksSlide() {
  return (
    <div className="dk-frame dk-frame--dark dk-thanks">
      <header className="dk-top">
        <Logos onDark />
      </header>
      <div className="dk-thanks__copy">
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
      <figure className="dk-thanks__qr dk-in" style={d(3)}>
        <img src="/slides/qr-trai-nghiem.png" alt="Mã QR trải nghiệm SellerPilot" />
        <figcaption>Quét để trải nghiệm</figcaption>
      </figure>
      <div className="dk-thanks__band" aria-hidden="true" />
    </div>
  );
}
