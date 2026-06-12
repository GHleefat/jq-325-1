import type { WatermarkPosition } from "@/types";

export const loadImage = (
  file: File | string
): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      resolve(img);
    };

    img.onerror = () => {
      reject(new Error("Failed to load image"));
    };

    if (typeof file === "string") {
      img.src = file;
    } else {
      img.src = URL.createObjectURL(file);
    }
  });
};

export const calculatePosition = (
  position: WatermarkPosition,
  canvasW: number,
  canvasH: number,
  wmW: number,
  wmH: number,
  margin: number
): { x: number; y: number } => {
  let x: number;
  let y: number;

  switch (position) {
    case "top-left":
      x = margin;
      y = margin;
      break;
    case "top-center":
      x = (canvasW - wmW) / 2;
      y = margin;
      break;
    case "top-right":
      x = canvasW - wmW - margin;
      y = margin;
      break;
    case "center-left":
      x = margin;
      y = (canvasH - wmH) / 2;
      break;
    case "center":
      x = (canvasW - wmW) / 2;
      y = (canvasH - wmH) / 2;
      break;
    case "center-right":
      x = canvasW - wmW - margin;
      y = (canvasH - wmH) / 2;
      break;
    case "bottom-left":
      x = margin;
      y = canvasH - wmH - margin;
      break;
    case "bottom-center":
      x = (canvasW - wmW) / 2;
      y = canvasH - wmH - margin;
      break;
    case "bottom-right":
      x = canvasW - wmW - margin;
      y = canvasH - wmH - margin;
      break;
    default:
      x = canvasW - wmW - margin;
      y = canvasH - wmH - margin;
  }

  return { x, y };
};
