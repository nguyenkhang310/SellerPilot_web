import type { CSSProperties } from "react";
import { Phone } from "../../site/Devices";
import { d, Frame, Logos, Title } from "../Frame";

export function CoverSlide() {
  const screens = [
    "/assets/sellerpilot-dashboard.png",
    "/assets/sellerpilot-assistant.png",
    "/assets/sellerpilot-product-clean.png",
  ];
  return (
    <div className="dk-frame dk-frame--light dk-cover">
      <header className="dk-top">
        <Logos />
      </header>

      <div className="dk-cover__copy">
        <p className="dk-kicker dk-in" style={d(0)}>
          Nhóm ShipCODE, Trường ĐH Công nghệ Kỹ thuật TP.HCM
        </p>
        <h1 className="dk-cover__wordmark dk-in" style={d(1)}>
          Seller<span>Pilot</span>
        </h1>
        <p className="dk-cover__sub dk-in" style={d(2)}>
          Trợ lý AI đăng bán và quản lý sản phẩm trên sàn thương mại điện tử
        </p>
        <p className="dk-cover__tagline dk-in" style={d(3)}>
          Bán hàng trên sàn, chỉ bằng <em>một cuộc trò chuyện</em>
        </p>
        <figure className="dk-cover__scan dk-in" style={d(4)}>
          <img
            src={`${import.meta.env.BASE_URL}assets/sellerpilot-experience-qr.png`}
            alt="Mã QR trải nghiệm SellerPilot"
            width="232"
            height="232"
          />
          <figcaption>
            Quét để <em>trải nghiệm</em>
          </figcaption>
        </figure>
      </div>

      <div className="dk-cover__stage" aria-hidden="true">
        <div className="dk-cover__disc dk-pop" style={d(1)} />
        {screens.map((src, i) => (
          <div key={src} className={`dk-cover__phone dk-cover__phone--${i} dk-in`} style={d(2 + i)}>
            <Phone>
              <img src={src} alt="" />
            </Phone>
          </div>
        ))}
      </div>
    </div>
  );
}

const agenda = [
  "Bối cảnh và vấn đề",
  "Giải pháp SellerPilot",
  "Công nghệ",
  "Mô hình kinh doanh",
  "Triển khai và tài chính",
  "Phản hồi khách hàng",
];

export function AgendaSlide() {
  return (
    <Frame section="Nội dung">
      <div className="dk-agenda">
        <Title>
          Nội dung <em>trình bày</em>
        </Title>
        <ol className="dk-agenda__list">
          {agenda.map((item, i) => (
            <li key={item} className="dk-in" style={d(2 + i)}>
              <span className="dk-outline-num">0{i + 1}</span>
              <strong>{item}</strong>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

// Values read from the deck's market chart (tỷ USD).
const market = [
  { year: "2020", value: 12 },
  { year: "2021", value: 14 },
  { year: "2022", value: 16 },
  { year: "2023", value: 21 },
  { year: "2024", value: 25 },
];

export function ContextSlide() {
  return (
    <Frame section="Bối cảnh">
      <div className="dk-context">
        <div className="dk-context__copy">
          <Title>
            Bối cảnh và <em>cơ hội</em>
          </Title>
          <div className="dk-bigstat dk-in" style={d(2)}>
            <strong>
              25+<small>tỷ USD</small>
            </strong>
            <p>Thị trường TMĐT Việt Nam năm 2024, tăng khoảng 20%</p>
          </div>
          <ul className="dk-bullets">
            <li className="dk-in" style={d(3)}>
              Người bán nhỏ lẻ tự vận hành, không có đội ngũ
            </li>
            <li className="dk-in" style={d(4)}>
              Quy trình nhiều bước, dễ quá tải và nhầm lẫn
            </li>
          </ul>
        </div>

        <figure className="dk-chart dk-in" style={d(2)}>
          <div className="dk-chart__bars">
            {market.map((bar, i) => (
              <div key={bar.year} className="dk-chart__col">
                <span className="dk-chart__value">{bar.value}</span>
                <span
                  className={`dk-chart__bar${i === market.length - 1 ? " is-hl" : ""}`}
                  style={{ "--h": bar.value / 25, "--d": 3 + i } as CSSProperties}
                />
                <span className="dk-chart__year">{bar.year}</span>
              </div>
            ))}
          </div>
          <figcaption>Quy mô TMĐT Việt Nam, tỷ USD</figcaption>
        </figure>
      </div>
    </Frame>
  );
}

const tabs = ["Đăng bài", "Kho hàng", "Đơn hàng", "Doanh thu", "Mô tả sản phẩm", "Báo cáo"];

const pains = [
  "Xoay xở giữa 5–6 trang quản lý",
  "Dễ sai giá, lệch tồn kho",
  "Bí ý tưởng viết mô tả",
];

export function PainSlide() {
  return (
    <Frame section="Vấn đề">
      <div className="dk-pain">
        <div className="dk-pain__chaos" aria-hidden="true">
          {tabs.map((tab, i) => (
            <div key={tab} className={`dk-tab dk-tab--${i} dk-in`} style={d(1 + i)}>
              <span className="dk-tab__dots">
                <i />
                <i />
                <i />
              </span>
              <strong>{tab}</strong>
              <span className="dk-tab__line" />
              <span className="dk-tab__line dk-tab__line--short" />
            </div>
          ))}
          <p className="dk-pain__count dk-in" style={d(7)}>
            5–6 <small>trang quản lý</small>
          </p>
        </div>

        <div className="dk-pain__copy">
          <Title>
            Khó khăn <em>gặp phải</em>
          </Title>
          <ol className="dk-pain__list">
            {pains.map((pain, i) => (
              <li key={pain} className="dk-in" style={d(3 + i)}>
                <span className="dk-outline-num">0{i + 1}</span>
                <strong>{pain}</strong>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Frame>
  );
}
