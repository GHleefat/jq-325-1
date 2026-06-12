import { create } from "zustand";
import type {
  PhotoItem,
  WatermarkConfig,
  WatermarkType,
  WatermarkPosition,
  TextWatermark,
  ImageWatermark,
} from "@/types";

export type { PhotoItem, WatermarkType, WatermarkPosition };

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};

const defaultConfig: WatermarkConfig = {
  type: "text",
  position: "bottom-right",
  margin: 20,
  opacity: 0.8,
  rotation: 0,
  repeat: false,
  repeatGapX: 100,
  repeatGapY: 100,
  text: {
    type: "text",
    content: "© Watermark",
    fontSize: 32,
    fontFamily: "Inter, sans-serif",
    color: "#ffffff",
    opacity: 0.8,
    bold: true,
    italic: false,
  },
  image: {
    type: "image",
    file: null,
    url: "",
    width: 120,
    height: 120,
    opacity: 0.8,
  },
};

type SetConfigArgs =
  | [Partial<WatermarkConfig>]
  | [key: keyof WatermarkConfig, value: unknown];

type SetTextConfigArgs = [key: keyof TextWatermark, value: unknown];

type SetImageConfigArgs = [key: keyof ImageWatermark, value: unknown];

interface WatermarkState {
  photos: PhotoItem[];
  config: WatermarkConfig;
  previewPhotoId: string | null;
  addPhotos: (files: FileList | File[]) => Promise<void>;
  removePhoto: (id: string) => void;
  toggleSelectPhoto: (id: string) => void;
  selectAllPhotos: () => void;
  deselectAllPhotos: () => void;
  clearAllPhotos: () => void;
  setConfig: (...args: SetConfigArgs) => void;
  setTextConfig: (...args: SetTextConfigArgs) => void;
  setImageConfig: (...args: SetImageConfigArgs) => void;
  setPreviewPhoto: (id: string | null) => void;
}

const loadImageDimensions = (photo: PhotoItem): Promise<PhotoItem> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve({
        ...photo,
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };
    img.onerror = () => {
      resolve(photo);
    };
    img.src = photo.url;
  });
};

export const useWatermarkStore = create<WatermarkState>((set, get) => ({
  photos: [],
  config: defaultConfig,
  previewPhotoId: null,

  addPhotos: async (files) => {
    const fileArray = files instanceof FileList ? Array.from(files) : files;
    let newPhotos: PhotoItem[] = fileArray.map((file) => ({
      id: generateId(),
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      selected: true,
    }));

    newPhotos = await Promise.all(newPhotos.map(loadImageDimensions));

    set((state) => ({
      photos: [...state.photos, ...newPhotos],
      previewPhotoId:
        state.previewPhotoId ?? newPhotos[0]?.id ?? null,
    }));
  },

  removePhoto: (id) => {
    const state = get();
    const photo = state.photos.find((p) => p.id === id);
    if (photo) {
      URL.revokeObjectURL(photo.url);
    }
    const remainingPhotos = state.photos.filter((p) => p.id !== id);
    set({
      photos: remainingPhotos,
      previewPhotoId:
        state.previewPhotoId === id
          ? remainingPhotos[0]?.id ?? null
          : state.previewPhotoId,
    });
  },

  toggleSelectPhoto: (id) => {
    set((state) => ({
      photos: state.photos.map((p) =>
        p.id === id ? { ...p, selected: !p.selected } : p
      ),
    }));
  },

  selectAllPhotos: () => {
    set((state) => ({
      photos: state.photos.map((p) => ({ ...p, selected: true })),
    }));
  },

  deselectAllPhotos: () => {
    set((state) => ({
      photos: state.photos.map((p) => ({ ...p, selected: false })),
    }));
  },

  clearAllPhotos: () => {
    const state = get();
    state.photos.forEach((photo) => URL.revokeObjectURL(photo.url));
    set({
      photos: [],
      previewPhotoId: null,
    });
  },

  setConfig: (...args) => {
    if (args.length === 1) {
      const [partial] = args;
      set((state) => ({
        config: { ...state.config, ...partial },
      }));
    } else {
      const [key, value] = args;
      set((state) => ({
        config: { ...state.config, [key]: value },
      }));
    }
  },

  setTextConfig: (key, value) => {
    set((state) => ({
      config: {
        ...state.config,
        text: { ...state.config.text, [key]: value },
      },
    }));
  },

  setImageConfig: (key, value) => {
    set((state) => ({
      config: {
        ...state.config,
        image: { ...state.config.image, [key]: value },
      },
    }));
  },

  setPreviewPhoto: (id) => {
    set({ previewPhotoId: id });
  },
}));
