import { useMemo } from "react";
import { Trash2, Download, Package, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWatermarkStore } from "@/store/watermarkStore";
import { useBatchExport } from "@/hooks/useBatchExport";

export default function ExportToolbar() {
  const photos = useWatermarkStore((s) => s.photos);
  const clearAllPhotos = useWatermarkStore((s) => s.clearAllPhotos);
  const deselectAllPhotos = useWatermarkStore((s) => s.deselectAllPhotos);
  const selectAllPhotos = useWatermarkStore((s) => s.selectAllPhotos);

  const { exporting, progress, startExport } = useBatchExport();

  const selectedPhotos = useMemo(
    () => photos.filter((p) => p.selected),
    [photos],
  );
  const hasPhotos = photos.length > 0;
  const hasSelected = selectedPhotos.length > 0;
  const allSelected = hasPhotos && selectedPhotos.length === photos.length;

  const handleDelete = () => {
    if (!hasPhotos) return;
    if (!hasSelected) {
      if (confirm("确定要删除所有已上传的照片吗？")) clearAllPhotos();
      return;
    }
    if (!confirm(`确定要删除已选中的 ${selectedPhotos.length} 张照片吗？`))
      return;
    const selectedIds = new Set(selectedPhotos.map((p) => p.id));
    const { removePhoto } = useWatermarkStore.getState();
    selectedIds.forEach((id) => removePhoto(id));
  };

  const handleExport = () => {
    if (exporting) return;
    if (!hasSelected) {
      startExport(photos);
    } else {
      startExport(selectedPhotos);
    }
  };

  const toggleSelectAll = () => {
    if (!hasPhotos) return;
    if (allSelected) deselectAllPhotos();
    else selectAllPhotos();
  };

  const exportCount = hasSelected ? selectedPhotos.length : photos.length;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-4 pb-4 sm:px-6 sm:pb-6">
      <div
        className={cn(
          "pointer-events-auto mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-white/60 bg-white/80 shadow-2xl shadow-primary-900/10 backdrop-blur-2xl transition-all duration-300",
          exporting ? "ring-2 ring-primary-400/40" : "",
        )}
      >
        <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleSelectAll}
              disabled={!hasPhotos}
              className={cn(
                "flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50",
                allSelected
                  ? "bg-primary-50 text-primary-700 ring-1 ring-primary-200"
                  : "bg-slate-50 text-slate-600 ring-1 ring-slate-200 hover:bg-primary-50 hover:text-primary-600 hover:ring-primary-200",
              )}
            >
              {allSelected ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-md border-2 transition-colors",
                    hasPhotos
                      ? hasSelected
                        ? "border-primary-500 bg-primary-500/10"
                        : "border-slate-300"
                      : "border-slate-200",
                  )}
                />
              )}
              {allSelected ? "取消全选" : "全选"}
            </button>

            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-bold tabular-nums text-primary-700">
                {selectedPhotos.length}
              </span>
              <span className="text-sm text-slate-500">
                / {photos.length} 张已选
              </span>
              {!hasSelected && hasPhotos && (
                <span className="ml-2 rounded-full bg-accent-50 px-2 py-0.5 text-[11px] font-medium text-accent-700">
                  将导出全部 {photos.length} 张
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDelete}
              disabled={!hasPhotos || exporting}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium text-red-600 ring-1 ring-red-200 transition-all hover:bg-red-50 hover:-translate-y-0.5 hover:shadow-md hover:shadow-red-500/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              <Trash2 className="h-4 w-4" />
              {hasSelected ? "删除选中" : "全部删除"}
            </button>

            <button
              type="button"
              onClick={handleExport}
              disabled={!hasPhotos || exporting}
              className={cn(
                "group relative inline-flex min-w-[160px] items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-2 text-xs font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-60",
                !exporting &&
                  hasPhotos &&
                  "bg-gradient-primary shadow-lg shadow-primary-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary-500/35 active:translate-y-0",
              )}
            >
              {!exporting && (
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              )}
              {exporting ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  <span className="tabular-nums">导出中 {progress}%</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <Package className="h-3.5 w-3.5 opacity-90" />
                  <span>批量导出 ({exportCount})</span>
                </>
              )}
            </button>
          </div>
        </div>

        {exporting && (
          <div className="h-1.5 w-full overflow-hidden bg-slate-100">
            <div
              className="h-full bg-gradient-to-r from-primary-500 via-accent-400 to-primary-500 bg-[length:200%_100%] transition-[width] duration-200 ease-out animate-pulse"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
