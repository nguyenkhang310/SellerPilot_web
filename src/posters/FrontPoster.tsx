import { Masthead } from "./Masthead";

const screens = [
  {
    src: "/assets/sellerpilot-dashboard.png",
    alt: "Giao diện quản lý kinh doanh SellerPilot",
    index: "01",
    label: "Quản lý",
    position: "left",
    width: 946,
    height: 2048,
  },
  {
    src: "/assets/sellerpilot-assistant.png",
    alt: "Giao diện trợ lý AI SellerPilot",
    index: "02",
    label: "Trợ lý AI",
    position: "center",
    width: 946,
    height: 2048,
  },
  {
    src: "/assets/sellerpilot-product-clean.png",
    alt: "Giao diện đăng bán sản phẩm SellerPilot",
    index: "03",
    label: "Đăng bán",
    position: "right",
    width: 869,
    height: 1885,
  },
];

function IPhone({ screen }: { screen: (typeof screens)[number] }) {
  return (
    <figure className={`device device--${screen.position}`}>
      <div className="iphone">
        <span className="iphone__button iphone__button--silent" aria-hidden="true" />
        <span className="iphone__button iphone__button--up" aria-hidden="true" />
        <span className="iphone__button iphone__button--down" aria-hidden="true" />
        <span className="iphone__button iphone__button--power" aria-hidden="true" />
        <div className="iphone__bezel">
          <div className="iphone__screen">
            <img
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              draggable={false}
            />
          </div>
        </div>
      </div>
      <figcaption>
        <span className="device__index">{screen.index}</span>
        {screen.label}
      </figcaption>
    </figure>
  );
}

function Arrow() {
  return (
    <svg className="fact__arrow" viewBox="0 0 28 12" aria-hidden="true">
      <path d="M0 6h25M20 1.5 24.5 6 20 10.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function FrontPoster() {
  return (
    <article className="poster" aria-label="Poster A3 SellerPilot – Nhóm ShipCODE">
      <div className="poster__top">
        <Masthead />

        <h1 className="wordmark">
          Seller<span>Pilot</span>
        </h1>

        <div className="intro">
          <p className="tagline">
            Bán hàng trên sàn,
            <br />
            chỉ bằng một
            <br />
            <span className="tagline__bubble">cuộc trò chuyện.</span>
          </p>
          <p className="intro__deck">
            Trợ lý AI giúp đơn giản hóa việc đăng bán và quản lý sản phẩm trên sàn thương mại điện
            tử.
          </p>
        </div>
      </div>

      <section className="stage" aria-label="Giao diện ứng dụng SellerPilot">
        <div className="showcase">
          {screens.map((screen) => (
            <IPhone key={screen.src} screen={screen} />
          ))}
        </div>
      </section>

      <footer className="facts" aria-label="Thông tin nổi bật">
        <div className="fact">
          <strong className="fact__name">Live Control</strong>
          <p>Điều khiển app bằng giọng nói</p>
        </div>
        <div className="fact">
          <strong aria-label="Từ 5–6 trang còn 1">
            5–6
            <Arrow />1
          </strong>
          <p>Trang quản lý gộp vào 1 khung chat</p>
        </div>
        <div className="fact">
          <strong>
            4<small>lớp</small>
          </strong>
          <p>Kiến trúc bảo mật và kiểm soát AI</p>
        </div>
      </footer>
    </article>
  );
}
