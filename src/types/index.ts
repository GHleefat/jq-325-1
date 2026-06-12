export type WatermarkType = "text" | "image";

export type WatermarkPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "center-left"
  | "center"
  | "center-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface PhotoItem {
  id: string;
  file: File;
  url: string;
  name: string;
  width?: number;
  height?: number;
  selected: boolean;
}

export interface TextWatermark {
  type: "text";
  content: string;
  fontSize: number;
  fontFamily: string;
  color: string;
  opacity: number;
  bold: boolean;
  italic: boolean;
}

export interface ImageWatermark {
  type: "image";
  file: File | null;
  url: string;
  width: number;
  height: number;
  opacity: number;
}

export interface WatermarkConfig {
  type: WatermarkType;
  position: WatermarkPosition;
  margin: number;
  opacity: number;
  rotation: number;
  repeat: boolean;
  repeatGapX: number;
  repeatGapY: number;
  text: TextWatermark;
  image: ImageWatermark;
}
