// Feature list from the pitch deck ("Lợi thế cạnh tranh"), shared by the poster and the website.
export type Speaker = "seller" | "ai";

export const features: {
  n: string;
  title: string;
  desc: string;
  speaker: Speaker;
  bubble: string;
}[] = [
  {
    n: "01",
    title: "Live Control",
    desc: "Ra lệnh bằng giọng nói.",
    speaker: "seller",
    bubble: "Thêm ảnh này rồi đăng luôn.",
  },
  {
    n: "02",
    title: "Đăng bán từ hình ảnh",
    desc: "Tự viết mô tả, chuẩn SEO.",
    speaker: "seller",
    bubble: "Đăng chiếc xe đạp này nhé.",
  },
  {
    n: "03",
    title: "Hiểu tiếng Việt",
    desc: "Kể cả tiếng lóng đời thường.",
    speaker: "seller",
    bubble: "Để giá 5 xị cho khách nha.",
  },
  {
    n: "04",
    title: "Tự hỏi lại khi thiếu",
    desc: "Không đăng khi thiếu thông tin.",
    speaker: "ai",
    bubble: "Kho còn bao nhiêu hàng?",
  },
  {
    n: "05",
    title: "Báo cáo trong chat",
    desc: "Doanh thu, biểu đồ tức thì.",
    speaker: "seller",
    bubble: "Hôm nay shop thế nào?",
  },
  {
    n: "06",
    title: "Thống kê hiệu quả",
    desc: "Đếm giờ bạn tiết kiệm được.",
    speaker: "seller",
    bubble: "Tuần này tiết kiệm mấy giờ?",
  },
  {
    n: "07",
    title: "AI có ranh giới",
    desc: "Chống ghi trùng, ghi đè.",
    speaker: "ai",
    bubble: "Sản phẩm đã có, cập nhật?",
  },
  {
    n: "08",
    title: "Đa gian hàng, đa sàn",
    desc: "Shopee, UTE MALL, nhiều shop.",
    speaker: "seller",
    bubble: "Chuyển sang shop UTech.",
  },
];
