import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PhotoItem } from "@/store/watermarkStore";
import { useWatermarkStore } from "@/store/watermarkStore";

interface PhotoCardProps {
  photo: PhotoItem;
}

export default function PhotoCard({ photo }: PhotoCardProps) {
  const toggleSelectPhoto = useWatermarkStore((s) => s.toggleSelectPhoto);
  const removePhoto = useWatermarkStore((s) => s.removePhoto);
  const setPreviewPhoto = useWatermarkStore((s) => s.setPreviewPhoto);
  const previewPhotoId = useWatermarkStore((s) => s.previewPhotoId);
  const isPreview = previewPhotoId === photo.id;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    toggleSelectPhoto(photo.id);
    setPreviewPhoto(photo.id);
  };

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    removePhoto(photo.id);
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        "group relative aspect-square cursor-pointer overflow-hidden rounded-xl transition-all duration-200",
        photo.selected
          ? "ring-2 ring-blue-500 ring-offset-2 ring-offset-white scale-[1.03] shadow-lg shadow-blue-500/20"
          : "ring-1 ring-slate-200 hover:ring-slate-300 hover:shadow-md",
        isPreview &&
          !photo.selected &&
          "ring-2 ring-amber-400/70 ring-offset-2 ring-offset-white",
      )}
    >
      <img
        src={photo.url}
        alt={photo.name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

      <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between">
        <span className="rounded-md bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm shadow-sm">
          {photo.width}×{photo.height}
        </span>

        <button
          onClick={handleDelete}
          aria-label="删除照片"
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-full text-white shadow-md transition-all duration-200",
            "bg-red-500/90 hover:bg-red-600 hover:scale-110 active:scale-95",
            "opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0",
          )}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {photo.selected && (
        <div className="absolute top-2 left-2 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white shadow-lg shadow-blue-500/30 ring-2 ring-white/80">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </div>
      )}
    </div>
  );
}
