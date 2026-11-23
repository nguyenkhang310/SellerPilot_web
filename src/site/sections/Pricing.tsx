import { plans } from "../content";
import { Reveal } from "../Reveal";

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function Pricing() {
  return (
    <section className="sp-pricing" id="bang-gia" aria-labelledby="pricing-title">
      <div className="sp-wrap">
        <Reveal className="sp-pricing__head">
          <p className="sp-kicker">Bảng giá</p>
          <h2 id="pricing-title" className="sp-display sp-h2">
            Bắt đầu <em>miễn phí.</em>
          </h2>
          <p className="sp-lead">
            Dùng thử 3 tháng với giá 0đ cho 200 shop đầu tiên. Sau đó chọn gói vừa với shop của bạn.
          </p>
        </Reveal>
        <div className="sp-plans">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.name}
              delay={i * 110}
              className={`sp-plan${plan.featured ? " sp-plan--featured" : ""}`}
            >
              {plan.featured && <span className="sp-plan__badge">Đầy đủ nhất</span>}
              <p className="sp-plan__name">Gói {plan.name}</p>
              <p className="sp-plan__price">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
