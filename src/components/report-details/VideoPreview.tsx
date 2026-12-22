import { useState } from "react";
import PlayIcon from "../../assets/icons/play.svg?react";

type VideoPreviewProps = {
  src?: string;
  thumbnail?: string;
  duration?: string;
  emptyText?: string;
};

export default function VideoPreview({
  src,
  thumbnail,
  duration,
  emptyText = "لا يوجد فيديو لهذا البلاغ",
}: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying && src) {
    return (
      <div className="h-[250px] min-w-0 flex-1 overflow-hidden rounded-fig-s bg-black">
        <video
          src={src}
          controls
          autoPlay
          className="size-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="relative h-[250px] min-w-0 flex-1 overflow-hidden rounded-fig-s bg-prime-light">
      {thumbnail ? (
        <img src={thumbnail} alt="" className="size-full object-cover" />
      ) : src ? (
        <video
          src={src}
          preload="metadata"
          muted
          className="size-full object-cover"
        />
      ) : (
        <p className="flex size-full items-center justify-center text-caption font-medium text-gray">
          {emptyText}
        </p>
      )}

      {src && (
        <>
          <div className="absolute inset-0 bg-black/[0.44]" />
          <button
            type="button"
            aria-label="تشغيل الفيديو"
            onClick={() => setIsPlaying(true)}
            className="absolute left-1/2 top-1/2 flex size-[62px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/60"
          >
            <PlayIcon className="size-8" />
          </button>
          {duration && (
            <span className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-1 text-caption font-medium leading-none text-white">
              <span>معاينة الفيديو</span>
              <span dir="ltr">{duration}</span>
            </span>
          )}
        </>
      )}
    </div>
  );
}