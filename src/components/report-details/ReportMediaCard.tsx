import { useProtectedMedia } from "../../hooks/useProtectedMedia";
import type { ReportDetails } from "../../types/reportDetails";
import { formatClock } from "../../utils/formatClock";
import VideoPreview from "./VideoPreview";

type ReportMediaCardProps = {
  details: ReportDetails;
};

export default function ReportMediaCard({ details }: ReportMediaCardProps) {
  const isCamera = details.source === "camera";
  const { media, isLoading, photoFailed, videoFailed } = useProtectedMedia(
    details.media,
  );

  const title = isCamera ? "وسائط الكاميرا" : "المرفقات";
  const subtitle = isCamera
    ? "لقطة لحظة رصد الواقعة"
    : "وسائط مرفقة من المواطن عبر تطبيق درب";
  const photoTag = isCamera
    ? `${details.cameraId ?? ""} · ${formatClock(details.createdAt, true)}`
    : formatClock(details.createdAt);

  const hasPhoto = details.media.photo !== undefined;
  const hasVideo = details.media.videoUrl !== undefined;
  const hasNoMedia = !hasPhoto && !hasVideo;

  const failedText =
    photoFailed && videoFailed
      ? "الصورة والفيديو"
      : photoFailed
        ? "الصورة"
        : "الفيديو";
  const videoEmptyText = isLoading
    ? "جاري تحميل الفيديو..."
    : videoFailed
      ? "تعذر تحميل الفيديو"
      : undefined;

  return (
    <section className="flex flex-col gap-2.5 rounded-fig-s border border-border-soft bg-white p-4">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[18px] font-bold leading-[22px] text-primary">
            {title}
          </h2>
          <p className="text-[14px] font-medium leading-[17px] text-gray">
            {subtitle}
          </p>
        </div>
        {isCamera && details.confidence !== undefined && (
          <span className="rounded-fig-s bg-secondary-soft px-3 py-2 text-body-s font-medium leading-[17px] text-secondary">
            دقة التحليل {details.confidence}%
          </span>
        )}
      </header>

      {(photoFailed || videoFailed) && (
        <p role="alert" className="text-body-s font-medium text-red-700">
          تعذر تحميل {failedText}.
        </p>
      )}

      {hasNoMedia ? (
        <p className="flex h-[120px] items-center justify-center rounded-fig-s bg-prime-light text-caption font-medium text-gray">
          لا توجد وسائط مرفقة لهذا البلاغ
        </p>
      ) : (
        <div className="flex gap-4">
          {isLoading && hasPhoto && (
            <p
              role="status"
              className="flex h-[250px] w-[410px] shrink-0 items-center justify-center rounded-fig-s bg-prime-light text-caption font-medium text-gray"
            >
              جاري تحميل الصورة...
            </p>
          )}

          {media.photo && (
            <div className="relative h-[250px] w-[410px] shrink-0 overflow-hidden rounded-fig-s">
              <img src={media.photo} alt="" className="size-full object-cover" />
              <div className="absolute inset-0 bg-black/[0.44]" />
              <span
                dir="ltr"
                className="absolute left-3 top-3 rounded bg-black/40 px-2 py-1 text-[9px] font-medium leading-none text-white"
              >
                {photoTag}
              </span>
              {isCamera && (
                <span className="absolute bottom-3 right-3 text-caption font-medium leading-none text-white">
                  اللقطة المسجلة عند إنشاء التنبيه
                </span>
              )}
            </div>
          )}

          <VideoPreview
            src={media.videoUrl}
            thumbnail={media.videoThumbnail}
            duration={media.videoDuration}
            emptyText={videoEmptyText}
          />
        </div>
      )}
    </section>
  );
}