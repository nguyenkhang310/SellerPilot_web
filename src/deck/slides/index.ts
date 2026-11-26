import type { ComponentType } from "react";
import {
  AdvantageSlide,
  FeedbackSlide,
  FinanceSlide,
  RevenueSlide,
  StrategySlide,
  ThanksSlide,
} from "./Business";
import { AppDemoSlide, ExtensionSlide, LiveDemoSlide, LiveIntroSlide, SolutionSlide } from "./Demo";
import { AgendaSlide, ContextSlide, CoverSlide, PainSlide } from "./Intro";
import { ArchitectureSlide, SecuritySlide } from "./Product";

export interface SlideDef {
  id: string;
  title: string;
  /** Suggested speaking time in seconds. */
  seconds: number;
  /** Speaker notes shown in presenter view. */
  notes: string[];
  Component: ComponentType;
}

export const slides: SlideDef[] = [
  {
    id: "cover",
    title: "Mở đầu",
    seconds: 30,
    Component: CoverSlide,
    notes: [
      "Kính chào Hội đồng. Chúng tôi là nhóm ShipCODE, Trường Đại học Công nghệ Kỹ thuật TP. Hồ Chí Minh.",
      "Hôm nay chúng tôi giới thiệu SellerPilot: trợ lý AI giúp người bán đăng bán và quản lý sản phẩm trên sàn TMĐT.",
      "Thông điệp xuyên suốt: bán hàng trên sàn, chỉ bằng một cuộc trò chuyện.",
    ],
  },
  {
    id: "agenda",
    title: "Nội dung",
    seconds: 15,
    Component: AgendaSlide,
    notes: [
      "Bài trình bày gồm 6 phần: bối cảnh và vấn đề, giải pháp, công nghệ, mô hình kinh doanh, triển khai và tài chính, cuối cùng là phản hồi khách hàng.",
      "Lướt nhanh, không đọc từng dòng.",
    ],
  },
  {
    id: "context",
    title: "Bối cảnh & cơ hội",
    seconds: 45,
    Component: ContextSlide,
    notes: [
      "Năm 2024, thị trường TMĐT Việt Nam vượt 25 tỷ USD, tăng khoảng 20% và gần gấp đôi so với năm 2020 (khoảng 12 tỷ USD).",
      "Cơ hội rất lớn, nhưng phần lớn người bán nhỏ lẻ phải tự vận hành, không có đội ngũ hỗ trợ.",
      "Quy trình nhiều bước khiến họ quá tải, tốn thời gian và dễ nhầm lẫn.",
    ],
  },
  {
    id: "pain",
    title: "Khó khăn gặp phải",
    seconds: 45,
    Component: PainSlide,
    notes: [
      "Thứ nhất: người bán phải xoay xở giữa 5-6 trang quản lý, từ đăng bài, kho, đơn hàng đến doanh thu.",
      "Thứ hai: nhập liệu thủ công dễ sai giá, lệch tồn kho và mất hàng giờ mỗi ngày.",
      "Thứ ba: viết mô tả sản phẩm sao cho bắt mắt, thu hút khách cũng tốn rất nhiều thời gian.",
      "Chuyển ý: vậy nếu tất cả chỉ cần một cuộc trò chuyện thì sao?",
    ],
  },
  {
    id: "solution",
    title: "Giải pháp",
    seconds: 40,
    Component: SolutionSlide,
    notes: [
      "SellerPilot gom tất cả vào một cuộc trò chuyện: thay 5-6 trang quản lý bằng một khung chat duy nhất.",
      "Ba màn hình đang chạy là thao tác thật trên app: xem doanh thu, hỏi trợ lý và đăng bán.",
      "Có 3 cách dùng: app trên điện thoại, Live Control bằng giọng nói và extension trên Chrome.",
    ],
  },
  {
    id: "app",
    title: "Thao tác qua cuộc trò chuyện",
    seconds: 60,
    Component: AppDemoSlide,
    notes: [
      "Video là thao tác thật, các bước bên trái sáng lên theo video. Bấm vào một bước để tua video tới đúng đoạn đó.",
      "Bước 1: gửi 2 ảnh xe đạp kèm một câu lệnh: viết tiêu đề và mô tả, giá 300 nghìn, tồn kho 20 cái.",
      "Bước 2: SellerPilot tạo thẻ “Sẵn sàng kiểm tra”. Chưa có gì được đăng cho tới khi người bán bấm.",
      "Bước 3 và 4: bấm Đăng sản phẩm, sản phẩm lên shop UTech Official và có ngay trong danh sách.",
    ],
  },
  {
    id: "live-intro",
    title: "Live Control",
    seconds: 20,
    Component: LiveIntroSlide,
    notes: [
      "Và đây là tính năng nổi bật nhất của bản Ultimate: Live Control.",
      "Người bán không cần gõ phím, chỉ cần nói. SellerPilot lắng nghe, hiểu và trả lời ngay bằng giọng nói.",
      "Dừng một nhịp để Hội đồng nhìn màn hình, rồi chuyển sang demo.",
    ],
  },
  {
    id: "live",
    title: "Live Control: demo",
    seconds: 60,
    Component: LiveDemoSlide,
    notes: [
      "Live Control có trong gói Ultimate: người bán không cần gõ, chỉ cần nói. Video có tiếng, bấm phím M để bật hoặc tắt tiếng. Bấm vào một câu thoại để nghe lại đoạn đó.",
      "Câu hỏi đầu: doanh thu ngày hôm qua. SellerPilot trả lời ngay bằng giọng nói: 45.252.000 đồng, kèm biểu đồ.",
      "Câu hỏi thứ hai: sản phẩm nào gần hết hàng. Trả lời: 12 mã còn từ 5 sản phẩm trở xuống.",
      "Live Control cũng đăng bán được bằng giọng nói, ví dụ xe máy Honda SH giá 100 triệu, tồn kho 100 chiếc.",
    ],
  },
  {
    id: "extension",
    title: "SellerPilot trên Chrome",
    seconds: 50,
    Component: ExtensionSlide,
    notes: [
      "Video là thao tác thật trên Kênh Người Bán Shopee, các mục bên trái sáng lên theo video. Bấm vào một mục để tua tới đoạn đó.",
      "Mở SellerPilot ngay cạnh trang quản lý, hỏi nhanh tồn kho, tải ảnh lên để soạn bản nháp.",
      "Điểm mạnh nhất: SellerPilot tự điền form Thêm sản phẩm của Shopee, người bán chỉ việc kiểm tra và bấm đăng.",
    ],
  },
  {
    id: "architecture",
    title: "Kiến trúc đa sàn",
    seconds: 45,
    Component: ArchitectureSlide,
    notes: [
      "App và Extension cùng đi qua một Core Service xử lý chat, tư vấn và bán hàng.",
      "Core kết nối các sàn qua Marketplace Port. Mỗi sàn có một Adapter riêng do Adapter Factory tạo theo cấu hình.",
      "Hiện tại UTE MALL Adapter đang được sử dụng; Shopee Adapter sẽ tích hợp sau. Thêm sàn mới không cần sửa lõi.",
    ],
  },
  {
    id: "security",
    title: "Bảo mật 4 lớp",
    seconds: 45,
    Component: SecuritySlide,
    notes: [
      "Mọi yêu cầu từ App (Expo) và Extension MV3 phải qua 4 lớp kiểm soát trước khi tới FastAPI Backend.",
      "Lớp 1: security headers. Lớp 2: lọc đầu vào chống XSS, SQLi, SSRF. Lớp 3: xác thực và phân quyền. Lớp 4: AI guardrails chống prompt injection và che thông tin cá nhân.",
      "Hacker hay người lạ bị chặn ngay từ lớp 1 và 2. Google Gemini chỉ nhận dữ liệu sau lớp 4.",
    ],
  },
  {
    id: "revenue",
    title: "Mô hình doanh thu",
    seconds: 45,
    Component: RevenueSlide,
    notes: [
      "Người bán được dùng thử miễn phí 3 tháng.",
      "Sau đó có 3 gói: Lite 35.000đ, Standard 149.000đ và Ultimate 299.000đ mỗi tháng. Ultimate có Live Control và quản lý đa shop.",
      "Doanh thu bình quân mỗi shop là 133.400đ, lãi gộp 107.200đ, biên lãi gộp 80,4%.",
    ],
  },
  {
    id: "advantage",
    title: "Lợi thế cạnh tranh",
    seconds: 45,
    Component: AdvantageSlide,
    notes: [
      "So với KiotViet và Sapo, SellerPilot có 7 tính năng mà hai nền tảng này chưa có, nổi bật là Live Control, thao tác bằng chat tiếng Việt hiểu cả tiếng lóng như “5 xị”, và đăng bán tự động từ hình ảnh.",
      "Chỉ riêng tính năng liên kết nhiều gian hàng là cả ba cùng có.",
    ],
  },
  {
    id: "strategy",
    title: "Chiến lược triển khai",
    seconds: 60,
    Component: StrategySlide,
    notes: [
      "Quảng bá: video ngắn TikTok/Reels so sánh trước và sau, kết hợp seeding trong cộng đồng người bán.",
      "Free Trial có kiểm soát: 200 shop đầu miễn phí 3 tháng (ngân sách 9 triệu), shop 201-350 dùng thử 1 tháng, từ shop 351 vào danh sách chờ hoặc dùng thử 14 ngày.",
      "Lộ trình: tháng 1-3 ra mắt MVP; tháng 4-6 hoàn thiện pháp lý và chuyển đổi sang gói trả phí; tháng 7-12 tăng tốc, hoàn vốn vào tháng 10 với 270 shop.",
      "Năm 2 mở rộng sang TikTok Shop và Lazada: trung bình 420 shop/tháng, doanh thu 672,34 triệu, EBIT 360,29 triệu.",
    ],
  },
  {
    id: "finance",
    title: "Tài chính & kêu gọi đầu tư",
    seconds: 60,
    Component: FinanceSlide,
    notes: [
      "Chúng tôi kêu gọi 40 triệu đồng cho 20% cổ phần, tương ứng định giá sau đầu tư 200 triệu.",
      "Phân bổ: marketing 12 triệu, trial cho 200 shop 9 triệu, server, AI và voice 8 triệu, pháp lý và bảo mật 6 triệu, dev store và dự phòng 5 triệu.",
      "Hiệu quả: tháng 4 đạt 56 shop là hòa vốn giai đoạn 1, tháng 10 hoàn vốn dự án, năm 2 ROI dự kiến 180,1%/năm.",
    ],
  },
  {
    id: "feedback",
    title: "Phản hồi khách hàng",
    seconds: 45,
    Component: FeedbackSlide,
    notes: [
      "Video là buổi phỏng vấn thật (không tiếng). Chúng tôi đã phỏng vấn anh Hoàng Long, sinh viên ngành TMĐT đang kinh doanh phụ kiện điện thoại trên Shopee.",
      "Long thiếu thời gian vì bận học, bài đăng còn sơ sài. Sau buổi demo, Long ấn tượng nhất với việc AI tự viết mô tả và thiết kế bài đăng từ hình ảnh.",
      "Long đánh giá mức giá hợp lý, chủ động xin thông tin liên hệ và đồng ý dùng thử.",
    ],
  },
  {
    id: "thanks",
    title: "Cảm ơn",
    seconds: 15,
    Component: ThanksSlide,
    notes: [
      "Cảm ơn Hội đồng đã lắng nghe. Nhắc lại thông điệp: bán hàng trên sàn, chỉ bằng một cuộc trò chuyện.",
      "Mời Hội đồng đặt câu hỏi. Nếu được hỏi về số liệu, quay lại slide Tài chính (15) hoặc Chiến lược (14) bằng phím số trên màn hình người thuyết trình.",
    ],
  },
];
