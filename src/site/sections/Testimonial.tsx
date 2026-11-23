import { Reveal } from "../Reveal";

// Feedback slide: Hoàng Long after the product demo.
export function Testimonial() {
  return (
    <section className="sp-quote" aria-labelledby="quote-title">
      <div className="sp-wrap">
        <Reveal>
          <p id="quote-title" className="sp-kicker">
            Phản hồi sau buổi demo
          </p>
          <blockquote className="sp-quote__text">
            <p>
              AI tự động viết mô tả và thiết kế bài đăng từ hình ảnh sản phẩm, lại có thể lưu nháp
              để chỉnh sửa trước khi đăng.
            </p>
          </blockquote>
          <p className="sp-quote__who">
            <strong>Hoàng Long</strong>
            <span>Sinh viên ngành TMĐT, kinh doanh phụ kiện điện thoại trên Shopee</span>
          </p>
        </Reveal>
        <Reveal className="sp-quote__tags" delay={150}>
          <span>Hào hứng với tính năng AI</span>
          <span>Mức giá hợp lý, dễ tiếp cận</span>
          <span>Đồng ý trải nghiệm bản dùng thử</span>
        </Reveal>
      </div>
    </section>
  );
}
