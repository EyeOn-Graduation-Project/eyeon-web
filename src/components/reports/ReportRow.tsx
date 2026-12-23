import EyeIcon from "../../assets/icons/eye.svg?react";
import LocationIcon from "../../assets/icons/location.svg?react";
import { reportSourcesConfig } from "../../config/reportSources";
import {
  reportsTableGrid,
  incomingReportsGrid,
} from "../../config/reportsTable";
import type { Report } from "../../types/report";
import StatusBadge from "../ui/StatusBadge";
import { formatReportDate, formatReportTime } from "../../utils/formatDateTime";
import { useLocation, useNavigate } from "react-router-dom";

type ReportRowProps = {
  report: Report;
  onView?: (id: string) => void;
  showDate?: boolean;
};

function ReportRow({ report, onView, showDate = false }: ReportRowProps) {
  const source = reportSourcesConfig[report.source];
  const SourceIcon = source.icon;
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  return (
    <div
      className={`${showDate ? incomingReportsGrid : reportsTableGrid} min-h-[76.6px] border-b-[0.6px] border-border-light py-5 transition-colors last:border-b-0 hover:bg-secondary-light`}
    >
      <span className="text-button font-medium text-gray-dark">
        {report.id}
      </span>

      <span className="text-button font-medium text-gray-dark">
        {report.incidentType}
      </span>

      <div className="flex items-center gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-[4px] bg-prime-light text-primary">
          <SourceIcon className="size-4" />
        </span>
        <span className="text-caption font-medium text-gray">
          {source.label}
        </span>
      </div>

      <div className="flex items-center gap-1">
        <LocationIcon className="size-3.5 shrink-0 text-gray-dark" />
        <p className="min-w-0 flex-1 text-caption font-medium leading-4 text-gray">
          {report.location}
        </p>
      </div>

      {showDate && (
        <div className="text-caption font-medium leading-[18px] text-gray">
          <p>{formatReportDate(report.createdAt)}</p>
          <p dir="ltr" className="text-right">
            {formatReportTime(report.createdAt)}
          </p>
        </div>
      )}

      <div>
        <StatusBadge status={report.status} />
      </div>

      <div>
        <button
          type="button"
          aria-label={`عرض تفاصيل البلاغ ${report.id}`}
          onClick={() =>
            onView
              ? onView(report.id)
              : navigate(
                  `${report.status === "confirmed" || report.status === "fake" ? "/reports-history" : "/incoming-reports"}/${report.id}`,
                  { state: { from: pathname + search } },
                )
          }
          className="flex size-8 items-center justify-center rounded-[8px] border-[0.6px] border-border-light bg-white text-primary transition-colors hover:border-secondary hover:bg-secondary hover:text-white"
        >
          <EyeIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}

export default ReportRow;
