import { appVideo } from "../content";
import { Phone } from "../Devices";
import { Reveal } from "../Reveal";
import { useScrollProgress } from "../scroll";
import { useChapterVideo } from "../useChapterVideo";
import { ChapterList } from "./ChapterList";
import { VideoControls } from "./VideoControls";

export function AppDemo() {
  const ref = useScrollProgress<HTMLElement>("view");
  const video = useChapterVideo(appVideo);

  return (
    <section ref={ref} className="sp-app" id="app" aria-labelledby="app-title">
      <div className="sp-wrap sp-app__grid">
        <div className="sp-app__copy">
          <Reveal>
            <p className="sp-kicker">SellerPilot App</p>
            <h2 id="app-title" className="sp-display sp-h2">
              Quản lý shop
              <br />
              <em>bằng tin nhắn.</em>
            </h2>
            <p className="sp-lead">
              Doanh thu, tồn kho, đăng bán: hỏi là có, nhắn là xong. Xem SellerPilot làm việc trong
              một phút.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ChapterList
              chapters={appVideo.chapters}
              active={video.active}
              onSelect={video.seek}
              barsRef={video.barsRef}
            />
          </Reveal>
        </div>

        <div className="sp-app__stage">
          <div className="sp-app__disc" aria-hidden="true" />
          <div className="sp-app__device">
            <Phone>
              <video
                ref={video.videoRef}
                src={appVideo.src}
                poster={appVideo.poster}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Video thao tác ứng dụng SellerPilot"
              />
            </Phone>
          </div>
          <VideoControls
            playing={video.playing}
            muted={video.muted}
            onTogglePlay={video.togglePlay}
            onToggleMuted={video.toggleMuted}
            showSound
          />
        </div>
      </div>
    </section>
  );
}
