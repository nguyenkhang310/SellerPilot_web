/** Shared poster masthead: university + team logos and credit line. */
export function Masthead() {
  return (
    <header className="masthead">
      <div className="masthead__logos">
        <img
          className="masthead__hcmute"
          src="/assets/hcmute-logo.png"
          alt="HCM-UTE – Trường Đại học Công nghệ Kỹ thuật TP. Hồ Chí Minh"
          width="1603"
          height="1941"
        />
        <span className="masthead__divider" aria-hidden="true" />
        <img
          className="masthead__shipcode"
          src="/assets/shipcode-logo.png"
          alt="ShipCODE"
          width="1254"
          height="1254"
        />
      </div>
      <p className="masthead__meta">
        <strong>Nhóm ShipCODE</strong>
        <span>ĐH Công nghệ Kỹ thuật TP.HCM</span>
      </p>
    </header>
  );
}
