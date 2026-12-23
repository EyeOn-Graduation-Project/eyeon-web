import { useLocation, useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/ui/BackButton";
import StatusBadge from "../components/ui/StatusBadge";
import AutoDetectionCard from "../components/report-details/AutoDetectionCard";
import DecisionCard from "../components/report-details/DecisionCard";
import ReportDetailsCard from "../components/report-details/ReportDetailsCard";
import ReportMediaCard from "../components/report-details/ReportMediaCard";
import SuccessBanner from "../components/report-details/SuccessBanner";
import { useReportDetails } from "../hooks/useReportDetails";

const bannerMessages = {
  confirmed: "تم تأكيد البلاغ وتسجيل نتيجة المراجعة بنجاح.",
  fake: "تم تصنيف البلاغ كبلاغ غير صحيح وتسجيل المراجعة.",
} as const;

export default function ReportDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, pathname } = useLocation();
  const {
    details,
    status,
    isDecided,
    isLoading,
    error,
    retry,
    isSubmitting,
    decisionError,
    confirm,
    markFake,
  } = useReportDetails(id);

  const from = (state as { from?: string } | null)?.from;
  const section = pathname.startsWith("/reports-history")
    ? "/reports-history"
    : "/incoming-reports";
  const backPath = from ?? section;
  const goBack = () => navigate(backPath);

  if (isLoading || error || !details || !status) {
    return (
      <div className="flex max-w-[1062px] flex-col gap-5">
        <BackButton label="العودة إلى البلاغات" onClick={goBack} />

        {isLoading && (
          <p role="status" className="text-button font-medium text-gray">
            جاري تحميل تفاصيل البلاغ...
          </p>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-center justify-between gap-4 rounded-fig-s border border-red-200 bg-red-50 p-4 text-body-s text-red-700"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={retry}
              className="text-button underline"
            >
              إعادة المحاولة
            </button>
          </div>
        )}

        {!isLoading && !error && (
          <p className="text-button font-medium text-gray">البلاغ غير موجود.</p>
        )}
      </div>
    );
  }

  return (
    <div className="flex max-w-[1062px] flex-col gap-5">
      <div className="flex items-center justify-between">
        <BackButton label="العودة إلى البلاغات" onClick={goBack} />
        <StatusBadge status={status} />
      </div>

      {(status === "confirmed" || status === "fake") && (
        <SuccessBanner message={bannerMessages[status]} />
      )}

      {decisionError && (
        <div
          role="alert"
          className="rounded-fig-s border border-red-200 bg-red-50 p-4 text-body-s text-red-700"
        >
          {decisionError}
        </div>
      )}

      <div className="flex items-start gap-5">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <ReportDetailsCard details={details} />
          <ReportMediaCard key={details.id} details={details} />
        </div>

        <div className="flex w-[315px] shrink-0 flex-col gap-5">
          <DecisionCard
            disabled={isDecided || isSubmitting}
            onConfirm={confirm}
            onMarkFake={markFake}
          />
          {details.source === "camera" && (
            <AutoDetectionCard
              confidence={details.confidence ?? 0}
              startedAt={details.detectionStartedAt ?? details.createdAt}
              analysisSeconds={details.analysisSeconds ?? 0}
            />
          )}
        </div>
      </div>
    </div>
  );
}
