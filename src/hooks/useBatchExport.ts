import { useCallback, useRef, useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { useWatermarkStore, type PhotoItem } from "@/store/watermarkStore";
import { useCanvasWatermark } from "./useCanvasWatermark";

const getUniqueName = (name: string, used: Set<string>): string => {
  if (!used.has(name)) {
    used.add(name);
    return name;
  }
  const dot = name.lastIndexOf(".");
  const base = dot >= 0 ? name.substring(0, dot) : name;
  const ext = dot >= 0 ? name.substring(dot) : ".png";
  let i = 1;
  while (used.has(`${base} (${i})${ext}`)) i++;
  const result = `${base} (${i})${ext}`;
  used.add(result);
  return result;
};

export function useBatchExport() {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const abortRef = useRef(false);

  const photos = useWatermarkStore((s) => s.photos);

  const { applyWatermarkToBlob } = useCanvasWatermark(
    { current: null },
    undefined as unknown as PhotoItem,
  );

  const startExport = useCallback(
    async (targetPhotos?: PhotoItem[]) => {
      const items = targetPhotos ?? photos.filter((p) => p.selected);
      if (!items.length) return;

      setExporting(true);
      setProgress(0);
      abortRef.current = false;

      try {
        const zip = new JSZip();
        const usedNames = new Set<string>();

        for (let i = 0; i < items.length; i++) {
          if (abortRef.current) break;
          const photo = items[i];
          const blob = await applyWatermarkToBlob(photo);
          const filename = getUniqueName(
            photo.name.replace(/\.[^.]+$/, ".png"),
            usedNames,
          );
          zip.file(filename, blob);
          setProgress(Math.round(((i + 1) / items.length) * 100));
        }

        if (!abortRef.current) {
          const zipBlob = await zip.generateAsync({
            type: "blob",
            compression: "DEFLATE",
            compressionOptions: { level: 5 },
          });
          const ts = new Date()
            .toISOString()
            .replace(/[:T]/g, "-")
            .substring(0, 19);
          saveAs(zipBlob, `watermarked-photos-${ts}.zip`);
        }
      } catch (err) {
        console.error("Export failed:", err);
      } finally {
        setExporting(false);
        setTimeout(() => setProgress(0), 600);
      }
    },
    [photos, applyWatermarkToBlob],
  );

  return { exporting, progress, startExport };
}
