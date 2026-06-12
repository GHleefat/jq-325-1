import { useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  X,
  Image as ImageIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWatermarkStore, type PhotoItem } from "@/store/watermarkStore";
import { useCanvasWatermark } from "@/hooks/useCanvasWatermark";

function ZoomModal({
  photo,
  onClose,
}: {
  photo: PhotoItem;
  onClose: () => void;
}) {
  const modalCanvasRef = useRef<HTMLCanvasElement>(null);
  useCanvasWatermark(modalCanvasRef, photo);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-8 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20"
        onClick={onClose}
      >
        <X className="h-5 w-5" />
      </button>
      <div
        className="relative max-h-full max-w-full overflow-auto rounded-2xl bg-[#f8fafc] p-2 shadow-2xl ring-1 ring-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        <canvas
          ref={modalCanvasRef}
          className="max-h-[82vh] max-w-[82vw] object-contain"
          style={{
            backgroundImage:
              "linear-gradient(45deg, #e2e8f0 25%, transparent 25%), linear-gradient(-45deg, #e2e8f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e2e8f0 75%), linear-gradient(-45deg, transparent 75%, #e2e8f0 75%)",
            backgroundSize: "16px 16px",
            backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
            backgroundRepeat: "repeat",
          }}
        />
      </div>
    </div>
  );
}

export default function PreviewCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photos = useWatermarkStore((s) => s.photos);
  const previewPhotoId = useWatermarkStore((s) => s.previewPhotoId);
  const setPreviewPhoto = useWatermarkStore((s) => s.setPreviewPhoto);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [scale, setScale] = useState(1);

  const previewPhoto = useMemo(
    () => photos.find((p) => p.id === previewPhotoId) ?? null,
    [photos, previewPhotoId],
  );

  const currentIndex = photos.findIndex((p) => p.id === previewPhotoId);

  useCanvasWatermark(canvasRef, previewPhoto);

  const goPrev = () => {
    if (photos.length <= 1) return;
    const next = (currentIndex - 1 + photos.length) % photos.length;
    setPreviewPhoto(photos[next].id);
  };
  const goNext = () => {
    if (photos.length <= 1) return;
    const next = (currentIndex + 1) % photos.length;
    setPreviewPhoto(photos[next].id);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-4">
        <div className="min-w-0 flex-1">
          {previewPhoto ? (
            <>
              <h2
                className="truncate font-display text-lg font-semibold text-slate-800"
                title={previewPhoto.name}
              >
                {previewPhoto.name}
              </h2>
              <p className="text-xs text-slate-500">
                {previewPhoto.width} × {previewPhoto.height} px · 第{" "}
                {currentIndex + 1} / {photos.length} 张
              </p>
            </>
          ) : (
            <>
              <h2 className="font-display text-lg font-semibold text-slate-800">
                预览区
              </h2>
              <p className="text-xs text-slate-500">
                上传照片后实时预览水印效果
              </p>
            </>
          )}
        </div>
        <div className="ml-4 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 overflow-hidden rounded-full border border-slate-200 bg-slate-50/80 p-0.5">
            <button
              type="button"
              onClick={() => setScale((s) => Math.max(0.25, s - 0.1))}
              disabled={!previewPhoto}
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-white hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-40"
              title="缩小"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="w-12 text-center text-[11px] font-medium tabular-nums text-slate-600">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setScale((s) => Math.min(2, s + 0.1))}
              disabled={!previewPhoto}
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-white hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-40"
              title="放大"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => previewPhoto && setZoomOpen(true)}
            disabled={!previewPhoto}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all shadow-sm disabled:cursor-not-allowed disabled:opacity-40",
              previewPhoto
                ? "bg-gradient-to-br from-accent-500 to-accent-600 text-white shadow-accent-500/25 hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent-500/30 active:translate-y-0"
                : "bg-slate-200 text-slate-500",
            )}
          >
            <ZoomIn className="h-3.5 w-3.5" />
            放大预览
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.08),_transparent_50%),radial-gradient(circle_at_bottom_right,_rgba(245,158,11,0.08),_transparent_50%)]">
        {previewPhoto ? (
          <>
            <div className="pointer-events-none absolute inset-0 opacity-40 bg-texture-grid" />

            <button
              type="button"
              onClick={goPrev}
              className="absolute left-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-600 shadow-lg backdrop-blur-md transition-all hover:-translate-x-0.5 hover:bg-white hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-40"
              disabled={photos.length <= 1}
              title="上一张"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-600 shadow-lg backdrop-blur-md transition-all hover:translate-x-0.5 hover:bg-white hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-40"
              disabled={photos.length <= 1}
              title="下一张"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div
              className="relative flex max-h-[calc(100%-48px)] max-w-[calc(100%-48px)] items-center justify-center overflow-auto rounded-2xl bg-white/80 p-4 shadow-inner ring-1 ring-slate-200/60 backdrop-blur"
              style={{
                transform: `scale(${scale})`,
                transformOrigin: "center center",
              }}
            >
              <canvas
                ref={canvasRef}
                className="max-h-[65vh] max-w-full rounded-lg shadow-lg ring-1 ring-slate-200"
                style={{
                  backgroundImage:
                    "linear-gradient(45deg, #e2e8f0 25%, transparent 25%), linear-gradient(-45deg, #e2e8f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e2e8f0 75%), linear-gradient(-45deg, transparent 75%, #e2e8f0 75%)",
                  backgroundSize: "16px 16px",
                  backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
                  backgroundRepeat: "repeat",
                }}
              />
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-primary-500/10 via-accent-500/10 to-primary-500/10 ring-1 ring-white/60">
              <div className="absolute inset-2 rounded-2xl bg-gradient-to-br from-primary-500/5 to-accent-500/5" />
              <ImageIcon
                className="relative h-12 w-12 text-primary-500/80"
                strokeWidth={1.5}
              />
            </div>
            <div className="max-w-sm space-y-1.5">
              <h3 className="font-display text-xl font-semibold text-slate-700">
                暂无预览照片
              </h3>
              <p className="text-sm text-slate-500">
                请在左侧上传照片，选择后即可在此实时预览水印效果，支持左右切换和放大查看
              </p>
            </div>
          </div>
        )}
      </div>

      {zoomOpen && previewPhoto && (
        <ZoomModal photo={previewPhoto} onClose={() => setZoomOpen(false)} />
      )}
    </div>
  );
}
