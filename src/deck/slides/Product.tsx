import type { CSSProperties, ReactNode } from "react";
import { d, Frame, Title } from "../Frame";

/* ── Architecture diagrams (absolute layout on the 1920×1080 canvas) ── */

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="dk-arrow"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 0 10 5 0 10z" fill="#f47a12" />
      </marker>
      <marker
        id="dk-arrow-ink"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 0 10 5 0 10z" fill="#121212" />
      </marker>
      <marker
        id="dk-arrow-grey"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 0 10 5 0 10z" fill="#9a9a96" />
      </marker>
    </defs>
  );
}

function Box({
  x,
  y,
  w,
  h,
  className = "",
  delay = 0,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <div
      className={`dk-box dk-in ${className}`}
      style={{ left: x, top: y, width: w, height: h, "--d": delay } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function ArchitectureSlide() {
  return (
    <Frame section="Công nghệ">
      <div className="dk-diagram">
        <Title>
          Kiến trúc kết nối <em>đa sàn</em>
        </Title>

        <Box x={0} y={300} w={320} h={330} className="dk-box--group" delay={2}>
          <span className="dk-box__group-title">SellerPilot</span>
          <span className="dk-chip">App (Mobile)</span>
          <span className="dk-chip">Extension (Chrome)</span>
        </Box>

        <Box x={410} y={385} w={300} h={160} className="dk-box--core" delay={3}>
          <strong>Core Service</strong>
          <small>Chat, tư vấn, bán hàng</small>
        </Box>

        <Box x={800} y={250} w={650} h={470} className="dk-box--zone" delay={4}>
          <span className="dk-box__zone-title">Lớp kết nối & tích hợp</span>
        </Box>
        <Box x={830} y={415} w={240} h={100} className="dk-box--node" delay={5}>
          <strong>Marketplace Port</strong>
        </Box>
        <Box x={830} y={590} w={240} h={90} className="dk-box--node dk-box--muted" delay={6}>
          <strong>Adapter Factory</strong>
        </Box>
        <Box x={1150} y={330} w={270} h={130} className="dk-box--node" delay={6}>
          <strong>UTE MALL Adapter</strong>
          <span className="dk-status dk-status--live">Đang sử dụng</span>
        </Box>
        <Box x={1150} y={540} w={270} h={130} className="dk-box--node dk-box--dashed" delay={7}>
          <strong>Shopee Adapter</strong>
          <span className="dk-status">Tích hợp sau</span>
        </Box>

        <Box x={1490} y={250} w={238} h={470} className="dk-box--zone" delay={8}>
          <span className="dk-box__zone-title">Hệ thống đích</span>
        </Box>
        <Box x={1514} y={350} w={190} h={90} className="dk-box--target" delay={9}>
          <strong>UTE MALL</strong>
        </Box>
        <Box x={1514} y={560} w={190} h={90} className="dk-box--target dk-box--dashed" delay={9}>
          <strong>Shopee</strong>
        </Box>

        <svg className="dk-arrows dk-in" style={d(6)} viewBox="0 0 1728 820" aria-hidden="true">
          <ArrowDefs />
          <path d="M320 465H402" className="dk-line" markerEnd="url(#dk-arrow)" />
          <path d="M710 465H822" className="dk-line" markerEnd="url(#dk-arrow)" />
          <path d="M1070 450H1110V395H1142" className="dk-line" markerEnd="url(#dk-arrow)" />
          <path
            d="M1070 480H1110V605H1142"
            className="dk-line dk-line--dash"
            markerEnd="url(#dk-arrow)"
          />
          <path d="M950 590V523" className="dk-line dk-line--ink" markerEnd="url(#dk-arrow-ink)" />
          <path d="M1420 395H1506" className="dk-line" markerEnd="url(#dk-arrow)" />
          <path d="M1420 605H1506" className="dk-line dk-line--dash" markerEnd="url(#dk-arrow)" />
        </svg>

        <ul className="dk-legend dk-in" style={d(10)}>
          <li>
            <i className="dk-legend__solid" />
            Luồng chính (vận hành)
          </li>
          <li>
            <i className="dk-legend__dash" />
            Luồng tích hợp sau (Shopee)
          </li>
          <li>
            <i className="dk-legend__ink" />
            Luồng tạo adapter (theo cấu hình)
          </li>
        </ul>
      </div>
    </Frame>
  );
}

const layers = [
  { n: "01", title: "Security headers", desc: "Chống iframe, MIME sniffing" },
  { n: "02", title: "Input sanitizer", desc: "XSS, SQLi, SSRF, upload" },
  { n: "03", title: "Auth & access", desc: "Cookie, rate limit, IDOR" },
  { n: "04", title: "AI guardrails", desc: "Prompt injection, che PII" },
];

export function SecuritySlide() {
  return (
    <Frame section="Bảo mật">
      <div className="dk-diagram dk-diagram--security">
        <Title>
          Kiến trúc bảo mật <em>4 lớp</em>
        </Title>

        <Box x={330} y={150} w={330} h={100} className="dk-box--node" delay={2}>
          <strong>Expo Frontend</strong>
          <small>Gọi FastAPI</small>
        </Box>
        <Box x={700} y={150} w={330} h={100} className="dk-box--threat" delay={3}>
          <strong>Hacker / User lạ</strong>
          <small>Bị chặn từ lớp 1, 2</small>
        </Box>
        <Box x={1070} y={150} w={330} h={100} className="dk-box--node" delay={2}>
          <strong>Extension MV3</strong>
          <small>Đồng bộ đơn, chat AI</small>
        </Box>

        <Box x={110} y={320} w={1508} h={190} className="dk-box--shield" delay={4}>
          <span className="dk-box__zone-title">Kiểm soát bảo mật</span>
          <ol className="dk-layers">
            {layers.map((layer, i) => (
              <li key={layer.n} className={`dk-layer dk-layer--${i + 1} dk-in`} style={d(5 + i)}>
                <span>{layer.n}</span>
                <div>
                  <strong>{layer.title}</strong>
                  <small>{layer.desc}</small>
                </div>
              </li>
            ))}
          </ol>
        </Box>

        <Box x={460} y={570} w={420} h={100} className="dk-box--core" delay={9}>
          <strong>FastAPI Backend</strong>
          <small>REST API, cổng 8000</small>
        </Box>
        <Box x={1000} y={570} w={340} h={100} className="dk-box--node" delay={9}>
          <strong>UTE MALL Flask</strong>
          <small>Kênh người bán</small>
        </Box>
        <Box x={290} y={730} w={380} h={90} className="dk-box--node dk-box--muted" delay={10}>
          <strong>Google Gemini AI</strong>
          <small>Sau guardrails lớp 4</small>
        </Box>
        <Box x={830} y={730} w={380} h={90} className="dk-box--node dk-box--muted" delay={10}>
          <strong>Database (SQLite)</strong>
          <small>Dùng chung 2 server</small>
        </Box>

        <svg className="dk-arrows dk-in" style={d(8)} viewBox="0 0 1728 820" aria-hidden="true">
          <ArrowDefs />
          <path d="M495 250V312" className="dk-line" markerEnd="url(#dk-arrow)" />
          <path d="M1235 250V312" className="dk-line" markerEnd="url(#dk-arrow)" />
          <path d="M865 250V298" className="dk-line dk-line--threat" />
          <path d="M670 510V562" className="dk-line" markerEnd="url(#dk-arrow)" />
          <path d="M565 670V722" className="dk-line dk-line--ink" markerEnd="url(#dk-arrow-ink)" />
          <path d="M855 670V722" className="dk-line dk-line--ink" markerEnd="url(#dk-arrow-ink)" />
          <path
            d="M1105 670V722"
            className="dk-line dk-line--grey"
            markerEnd="url(#dk-arrow-grey)"
          />
        </svg>
        <span className="dk-blocked dk-in" style={d(8)}>
          <i aria-hidden="true">×</i> Bị chặn
        </span>
      </div>
    </Frame>
  );
}
