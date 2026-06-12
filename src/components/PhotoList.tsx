import { ImageOff, Layers, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import PhotoUploader from "./PhotoUploader";
import PhotoCard from "./PhotoCard";
import { useWatermarkStore } from "@/store/watermarkStore";

interface PhotoListProps {
  className?: string;
}

export default function PhotoList({ className }: PhotoListProps) {
  const photos = useWatermarkStore((s) => s.photos);
  const selectAllPhotos = useWatermarkStore((s) => s.selectAllPhotos);
  const deselectAllPhotos = useWatermarkStore((s) => s.deselectAllPhotos);
  const clearAllPhotos = useWatermarkStore((s) => s.clearAllPhotos);

  const selectedCount = photos.filter((p) => p.selected).length;
  const allSelected = photos.length > 0 && selectedCount === photos.length;

  const handleSelectToggle = () => {
    if (allSelected) {
      deselectAllPhotos();
    } else {
      selectAllPhotos();
    }
  };

  return (
    <div
      className={cn(
        "flex h-full min-h-0 flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/60",
        className,
      )}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 text-white shadow-sm shadow-blue-500/30">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-800">照片列表</h2>
            <p className="text-xs text-slate-500">
              {photos.length > 0 ? (
                <>
                  共{" "}
                  <span className="font-medium text-slate-700">
                    {photos.length}
                  </span>{" "}
                  张
                  {selectedCount > 0 && (
                    <>
                      ，已选{" "}
                      <span className="font-medium text-blue-600">
                        {selectedCount}
                      </span>{" "}
                      张
                    </>
                  )}
                </>
              ) : (
                "暂无照片"
              )}
            </p>
          </div>
        </div>

        {photos.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSelectToggle}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200",
                allSelected
                  ? "bg-blue-50 text-blue-600 hover:bg-blue-100"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100",
              )}
            >
              {allSelected ? "取消全选" : "全选"}
            </button>
            <button
              type="button"
              onClick={clearAllPhotos}
              className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition-all duration-200 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>清空</span>
            </button>
          </div>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        {photos.length === 0 ? (
          <div className="flex flex-1 flex-col">
            <div className="p-5">
              <PhotoUploader />
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 pb-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ImageOff className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">
                  还没有上传照片
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  在上方区域拖拽或点击添加照片开始
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex shrink-0 items-center gap-3 border-b border-slate-100 px-5 py-3.5">
              <PhotoUploader compact />
              <span className="text-xs text-slate-400">继续添加更多照片</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-2 gap-3">
                {photos.map((photo) => (
                  <PhotoCard key={photo.id} photo={photo} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
