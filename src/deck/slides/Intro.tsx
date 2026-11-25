import type { CSSProperties } from "react";
import { Phone } from "../../site/Devices";
import { d, Frame, Logos, Title } from "../Frame";

export function CoverSlide() {
  return (
    <div className="dk-frame dk-frame--light dk-cover">
      {/* Orange panel the hero phone stands across, like the poster. */}
      <div className="dk-cover__panel" aria-hidden="true" />

      <header className="dk-top">
        <Logos />
      </header>

      <div className="dk-cover__copy">
        <h1 className="dk-cover__wordmark dk-in" style={d(1)}>
          Seller<span>Pilot</span>
        </h1>
        <p className="dk-cover__tagline dk-in" style={d(2)}>
          Bán hàng trên sàn,
          <br />
          chỉ bằng{" "}
          <span className="dk-circled">
            một cuộc trò chuyện
            {/* Hand-drawn pencil loop around the key phrase: two loose passes with an overshoot. */}
            <svg viewBox="0 0 600 130" preserveAspectRatio="none" aria-hidden="true">
              <path
                pathLength={1}
                d="M486 22 C 360 4, 150 6, 58 30 C 4 46, 6 96, 118 110 C 262 128, 478 122, 562 90 C 612 70, 600 28, 470 16 C 404 10, 344 12, 300 18"
              />
              <path
                pathLength={1}
                d="M452 14 C 330 2, 140 14, 64 40 C 22 56, 30 102, 140 116 C 280 130, 492 112, 570 80 C 598 66, 584 34, 504 22"
              />
            </svg>
          </span>
        </p>

        <div className="dk-cover__qr dk-in" style={d(4)}>
          <img src="/slides/qr-trai-nghiem.png" alt="Mã QR trải nghiệm SellerPilot" />
          <strong>
            Quét để
            <br />
            trải nghiệm
          </strong>
        </div>
      </div>

      <div className="dk-cover__stage" aria-hidden="true">
        <div className="dk-cover__phone dk-cover__phone--back dk-in" style={d(3)}>
          <Phone>
            <img src="/slides/cover-dashboard.jpg" alt="" fetchPriority="high" />
          </Phone>
        </div>
        <div className="dk-cover__phone dk-cover__phone--hero dk-in" style={d(2)}>
          <Phone>
            <img src="/slides/cover-assistant.jpg" alt="" fetchPriority="high" />
          </Phone>
        </div>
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

// Real Seller Centre pages captured from the extension demo.
const pages = [
  { src: "/slides/shopee-tong-quan.jpg", label: "Kênh Người Bán" },
  { src: "/slides/shopee-them-san-pham.jpg", label: "Thêm sản phẩm" },
  { src: "/slides/shopee-thong-tin-co-ban.jpg", label: "Thông tin cơ bản" },
  { src: "/slides/shopee-thong-tin-chi-tiet.jpg", label: "Thông tin chi tiết" },
  { src: "/slides/shopee-danh-sach.jpg", label: "Danh sách sản phẩm" },
];

const pains = [
  "Xoay xở giữa 5-6 trang quản lý",
  "Dễ sai giá, lệch tồn kho",
  "Bí ý tưởng viết mô tả",
];

export function PainSlide() {
  return (
    <Frame section="Vấn đề">
      <div className="dk-pain">
        <div className="dk-pain__chaos" aria-hidden="true">
          {pages.map((page, i) => (
            <figure key={page.src} className={`dk-win dk-win--${i} dk-in`} style={d(1 + i * 0.6)}>
              <figcaption>{page.label}</figcaption>
              <img src={page.src} alt="" />
            </figure>
          ))}
          <p className="dk-pain__count dk-in" style={d(7)}>
            5-6 <small>trang quản lý</small>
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
