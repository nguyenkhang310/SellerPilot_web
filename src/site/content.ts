// Website copy and media, sourced from the pitch deck and the two demo recordings.

export interface Chapter {
  label: string;
  desc: string;
  /** Start time (s) inside the edited demo reel. */
  start: number;
  audio?: boolean;
}

export interface DemoVideo {
  id: "app" | "extension";
  src: string;
  poster: string;
  duration: number;
  chapters: Chapter[];
}

// Chapter starts match the cut list used to edit public/media/*.mp4.
export const appVideo: DemoVideo = {
  id: "app",
  src: "/media/sellerpilot-app.mp4",
  poster: "/media/sellerpilot-app-poster.jpg",
  duration: 66.7,
  chapters: [
    {
      label: "Quản lý doanh thu",
      desc: "Doanh thu, đơn hàng theo ngày, 7 ngày, 30 ngày.",
      start: 0,
    },
    { label: "Hỏi trợ lý AI", desc: "Hỏi hàng sắp hết, nhận ngay bảng tồn kho.", start: 8 },
    {
      label: "Đăng bán từ ảnh",
      desc: "Gửi ảnh kèm một câu lệnh, AI viết mô tả rồi đăng lên shop.",
      start: 20,
    },
    {
      label: "Live Control",
      desc: "Hỏi doanh thu, tồn kho bằng giọng nói.",
      start: 40.4,
      audio: true,
    },
  ],
};

export const extensionVideo: DemoVideo = {
  id: "extension",
  src: "/media/sellerpilot-extension.mp4",
  poster: "/media/sellerpilot-extension-poster.jpg",
  duration: 58.95,
  chapters: [
    { label: "Mở ngay trên Shopee", desc: "Trợ lý nằm cạnh trang Kênh Người Bán.", start: 0 },
    { label: "Hỏi nhanh tồn kho", desc: "Biết ngay sản phẩm nào sắp hết hàng.", start: 11 },
    { label: "Đăng bán từ ảnh", desc: "Tải ảnh, nhập yêu cầu, AI soạn sẵn bản nháp.", start: 19 },
    {
      label: "Tự điền form Shopee",
      desc: "Tự điền form Thêm sản phẩm, bạn chỉ việc bấm đăng.",
      start: 39.08,
    },
  ],
};

export const heroScreens = [
  { src: "/assets/sellerpilot-dashboard.png", alt: "Màn hình quản lý doanh thu", label: "Quản lý" },
  { src: "/assets/sellerpilot-assistant.png", alt: "Màn hình trợ lý AI", label: "Trợ lý AI" },
  {
    src: "/assets/sellerpilot-product-clean.png",
    alt: "Màn hình đăng bán sản phẩm",
    label: "Đăng bán",
  },
];

export const statement = {
  lead: "Người bán nhỏ lẻ đang phải xoay xở giữa 5–6 trang quản lý: đăng bài, kho, đơn hàng, doanh thu. Dễ sai giá, lệch tồn kho, mất hàng giờ nhập liệu.",
  highlight: "SellerPilot gom tất cả vào một cuộc trò chuyện.",
};

export const steps = [
  {
    title: "Tạo bản nháp",
    desc: "Gửi ảnh và một câu lệnh. AI viết tiêu đề, mô tả, giá và tồn kho.",
    img: "/media/steps/step-1.jpg",
  },
  {
    title: "Kiểm tra trước khi đăng",
    desc: "Xem lại thẻ sản phẩm. Chưa có gì được đăng cho tới khi bạn bấm.",
    img: "/media/steps/step-2.jpg",
  },
  {
    title: "Đồng bộ vào danh sách",
    desc: "Sản phẩm vào thẳng danh sách, sẵn sàng để quản lý.",
    img: "/media/steps/step-3.jpg",
  },
  {
    title: "Lên sàn thành công",
    desc: "Đăng lên gian hàng UTech Official chỉ với một chạm.",
    img: "/media/steps/step-4.jpg",
  },
];

export const securityLayers = [
  { n: "01", title: "Security headers", desc: "Chống iframe, MIME sniffing" },
  { n: "02", title: "Input sanitizer", desc: "XSS, SQLi, SSRF, upload" },
  { n: "03", title: "Auth & access", desc: "Cookie, rate limit, IDOR" },
  { n: "04", title: "AI guardrails", desc: "Prompt injection, che PII" },
];

export const plans = [
  {
    name: "Lite",
    price: "35.000",
    items: ["150 lượt AI/tháng", "1 shop", "Giữ kết nối & tra cứu cơ bản"],
  },
  {
    name: "Standard",
    price: "149.000",
    items: ["600 lượt AI/tháng", "1 shop", "Đăng bán từ ảnh, tối ưu SEO & báo cáo"],
  },
  {
    name: "Ultimate",
    price: "299.000",
    items: ["2.000 lượt AI/tháng", "Đa shop", "Live Control (Voice AI) thời gian thực"],
    featured: true,
  },
];

export const navLinks = [
  { href: "#app", label: "App" },
  { href: "#live-control", label: "Live Control" },
  { href: "#extension", label: "Extension" },
  { href: "#tinh-nang", label: "Tính năng" },
  { href: "#bao-mat", label: "Bảo mật" },
  { href: "#bang-gia", label: "Bảng giá" },
];
