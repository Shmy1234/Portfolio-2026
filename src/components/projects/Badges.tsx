import { STATUS_LABEL, type ProjectStatus, type ResultKind } from "@/lib/projects";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`dx-chip dx-status-${status}`}>{STATUS_LABEL[status]}</span>;
}

export function KindBadge({ kind }: { kind: ResultKind }) {
  return <span className={`dx-chip dx-badge-${kind}`}>{kind}</span>;
}
