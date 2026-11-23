import { features } from "../content/features";
import { Masthead } from "./Masthead";

const steps = ["Tạo nháp", "Kiểm tra", "Đồng bộ", "Lên sàn"];

const plans = [
  { name: "Gói Lite", price: "35K", note: "150 lượt AI · 1 shop" },
  { name: "Gói Standard", price: "149K", note: "600 lượt AI · 1 shop" },
  { name: "Gói Ultimate", price: "299K", note: "2.000 lượt AI · Đa shop" },
];

export function BackPoster() {
  return (
    <article className="poster" aria-label="Mặt sau poster – Tính năng SellerPilot">
      <div className="poster__top">
        <Masthead />

        <h1 className="back-title">
          Chat là <span>xong.</span>
        </h1>

        <p className="back-lead">
          <span className="back-lead__count">8 tính năng</span>, một khung chat.
        </p>
      </div>

      <section className="thread" aria-label="Tính năng SellerPilot">
        <ol className="thread__list">
          {features.map((feature) => (
            <li key={feature.n} className={`feature feature--${feature.speaker}`}>
              <span className="feature__num" aria-hidden="true">
                {feature.n}
              </span>
              <div className="feature__body">
                <h2>{feature.title}</h2>
                <p>{feature.desc}</p>
                <p className="feature__chat">
                  {feature.speaker === "ai" && (
                    <img
                      className="feature__avatar"
                      src="/assets/sellerpilot-logo.png"
                      alt="SellerPilot"
                      width="256"
                      height="256"
                    />
                  )}
                  <q className="feature__bubble">{feature.bubble}</q>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="flow" aria-labelledby="flow-title">
        <h2 id="flow-title" className="flow__title">
          Đăng bán qua chat trong 4 bước
        </h2>
        <ol className="flow__steps">
          {steps.map((step, index) => (
            <li key={step}>
              <span className="flow__num">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <footer className="plans" aria-label="Các gói dịch vụ">
        <p className="plans__trial">Dùng thử miễn phí 3 tháng</p>
        <div className="plans__grid">
          {plans.map((plan) => (
            <div key={plan.name} className="plan">
              <p className="plan__name">{plan.name}</p>
              <strong>
                {plan.price}
                <small>/tháng</small>
              </strong>
              <p className="plan__note">{plan.note}</p>
            </div>
          ))}
        </div>
      </footer>
    </article>
  );
}
