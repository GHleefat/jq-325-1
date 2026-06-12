import { useEffect, useCallback, RefObject } from "react";
import type { PhotoItem, WatermarkConfig } from "@/types";
import { loadImage, calculatePosition } from "@/utils/imageUtils";
import { useWatermarkStore } from "@/store/watermarkStore";

const drawTextWatermark = (
  ctx: CanvasRenderingContext2D,
  config: WatermarkConfig,
  canvasW: number,
  canvasH: number
) => {
  const { text, position, margin, rotation, repeat, repeatGapX, repeatGapY, opacity } =
    config;

  const fontStyle = text.italic ? "italic " : "";
  const fontWeight = text.bold ? "bold " : "";
  ctx.font = `${fontStyle}${fontWeight}${text.fontSize}px ${text.fontFamily}`;
  ctx.fillStyle = text.color;
  ctx.globalAlpha = opacity;
  ctx.textBaseline = "top";

  const metrics = ctx.measureText(text.content);
  const textW = metrics.width;
  const textH = text.fontSize * 1.2;

  const drawAt = (x: number, y: number) => {
    ctx.save();
    ctx.translate(x + textW / 2, y + textH / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.fillText(text.content, -textW / 2, -textH / 2);
    ctx.restore();
  };

  if (repeat) {
    const stepX = textW + repeatGapX;
    const stepY = textH + repeatGapY;
    for (let y = -stepY; y < canvasH + stepY; y += stepY) {
      for (let x = -stepX; x < canvasW + stepX; x += stepX) {
        drawAt(x, y);
      }
    }
  } else {
    const { x, y } = calculatePosition(
      position,
      canvasW,
      canvasH,
      textW,
      textH,
      margin
    );
    drawAt(x, y);
  }

  ctx.globalAlpha = 1;
};

const drawImageWatermark = (
  ctx: CanvasRenderingContext2D,
  config: WatermarkConfig,
  canvasW: number,
  canvasH: number,
  wmImage: HTMLImageElement
) => {
  const { image, position, margin, rotation, repeat, repeatGapX, repeatGapY, opacity } =
    config;

  ctx.globalAlpha = opacity;

  const drawAt = (x: number, y: number) => {
    ctx.save();
    ctx.translate(x + image.width / 2, y + image.height / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.drawImage(wmImage, -image.width / 2, -image.height / 2, image.width, image.height);
    ctx.restore();
  };

  if (repeat) {
    const stepX = image.width + repeatGapX;
    const stepY = image.height + repeatGapY;
    for (let y = -stepY; y < canvasH + stepY; y += stepY) {
      for (let x = -stepX; x < canvasW + stepX; x += stepX) {
        drawAt(x, y);
      }
    }
  } else {
    const { x, y } = calculatePosition(
      position,
      canvasW,
      canvasH,
      image.width,
      image.height,
      margin
    );
    drawAt(x, y);
  }

  ctx.globalAlpha = 1;
};

export function useCanvasWatermark(
  canvasRef: RefObject<HTMLCanvasElement>,
  photo: PhotoItem | null | undefined
) {
  const config = useWatermarkStore((s) => s.config);

  const render = useCallback(async () => {
    if (!canvasRef.current || !photo) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    try {
      const img = await loadImage(photo.url);
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      if (config.type === "text") {
        drawTextWatermark(ctx, config, canvas.width, canvas.height);
      } else if (config.type === "image" && config.image.url) {
        const wmImage = await loadImage(config.image.url);
        drawImageWatermark(ctx, config, canvas.width, canvas.height, wmImage);
      }
    } catch (err) {
      console.error("Watermark render failed:", err);
    }
  }, [canvasRef, photo, config]);

  useEffect(() => {
    render();
  }, [render]);

  const applyWatermarkToBlob = useCallback(
    (targetPhoto: PhotoItem): Promise<Blob> => {
      return new Promise(async (resolve, reject) => {
        try {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Failed to get canvas context"));
            return;
          }

          const img = await loadImage(targetPhoto.url);
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;

          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          if (config.type === "text") {
            drawTextWatermark(ctx, config, canvas.width, canvas.height);
          } else if (config.type === "image" && config.image.url) {
            const wmImage = await loadImage(config.image.url);
            drawImageWatermark(ctx, config, canvas.width, canvas.height, wmImage);
          }

          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve(blob);
              } else {
                reject(new Error("Failed to create blob"));
              }
            },
            "image/png",
            1.0
          );
        } catch (error) {
          reject(error);
        }
      });
    },
    [config]
  );

  return { applyWatermarkToBlob };
}
