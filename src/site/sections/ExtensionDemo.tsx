import { extensionVideo } from "../content";
import { Laptop } from "../Devices";
import { Reveal } from "../Reveal";
import { useScrollProgress } from "../scroll";
import { useChapterVideo } from "../useChapterVideo";
import { ChapterList } from "./ChapterList";
import { VideoControls } from "./VideoControls";

export function ExtensionDemo() {
  const ref = useScrollProgress<HTMLElement>("view");
  const video = useChapterVideo(extensionVideo);

  return (
    <section ref={ref} className="sp-ext" id="extension" aria-labelledby="ext-title">
      <Reveal className="sp-wrap sp-ext__head">
        <p className="sp-kicker">SellerPilot Extension cho Chrome</p>
        <h2 id="ext-title" className="sp-display sp-h2">
          Ngay trên <em>trang Shopee.</em>
        </h2>
        <p className="sp-lead">
          Mở SellerPilot cạnh Kênh Người Bán. Tải ảnh lên, AI soạn bài và tự điền form Thêm sản phẩm
          cho bạn.
        </p>
      </Reveal>

      <div className="sp-ext__stage">
        <Laptop>
          <video
            ref={video.videoRef}
            src={extensionVideo.src}
            poster={extensionVideo.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Video thao tác SellerPilot Extension trên Shopee"
          />
        </Laptop>
      </div>

      <div className="sp-wrap sp-ext__chapters">
        <ChapterList
          chapters={extensionVideo.chapters}
          active={video.active}
          onSelect={video.seek}
          barsRef={video.barsRef}
          variant="tabs"
        />
        <VideoControls
          playing={video.playing}
          muted={video.muted}
          onTogglePlay={video.togglePlay}
        />
      </div>
    </section>
  );
}
