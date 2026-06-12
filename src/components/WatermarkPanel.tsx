import { cn } from "@/lib/utils";
import { useWatermarkStore, type WatermarkType } from "@/store/watermarkStore";
import {
  Type,
  Image as ImageIcon,
  RotateCcw,
  Eye,
  CornerUpRight,
} from "lucide-react";
import PositionPicker from "./PositionPicker";
import TextWatermarkForm from "./TextWatermarkForm";
import ImageWatermarkForm from "./ImageWatermarkForm";

const tabs: { key: WatermarkType; label: string; icon: typeof Type }[] = [
  { key: "text", label: "文字水印", icon: Type },
  { key: "image", label: "图片水印", icon: ImageIcon },
];

export default function WatermarkPanel() {
  const config = useWatermarkStore((s) => s.config);
  const setConfig = useWatermarkStore((s) => s.setConfig);

  return (
    <div className="h-full flex flex-col bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl border-l border-slate-200/70 dark:border-slate-800/60">
      <div className="px-5 py-4 border-b border-slate-200/70 dark:border-slate-800/60">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 tracking-tight">
          水印配置
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">
          实时调整参数，预览即时更新
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-5 space-y-6">
          <div className="rounded-2xl bg-slate-100/70 dark:bg-slate-800/50 p-1.5 flex gap-1">
            {tabs.map(({ key, label, icon: Icon }) => {
              const isActive = config.type === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setConfig("type", key)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-sm font-semibold transition-all duration-300",
                    isActive
                      ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 scale-[1.02]"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/70 dark:hover:bg-slate-900/40",
                  )}
                >
                  <Icon className="w-4 h-4" strokeWidth={isActive ? 2.5 : 2} />
                  {label}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/30 p-5 shadow-sm">
            {config.type === "text" ? (
              <TextWatermarkForm />
            ) : (
              <ImageWatermarkForm />
            )}
          </div>

          <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/30 p-5 shadow-sm space-y-5">
            <PositionPicker />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <CornerUpRight className="w-4 h-4 text-slate-500" />
                  边距
                </label>
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-2.5 py-0.5 rounded-full">
                  {config.margin}px
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={config.margin}
                onChange={(e) => setConfig("margin", Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-5
                  [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-gradient-to-br
                  [&::-webkit-slider-thumb]:from-blue-500
                  [&::-webkit-slider-thumb]:to-blue-600
                  [&::-webkit-slider-thumb]:shadow-lg
                  [&::-webkit-slider-thumb]:shadow-blue-500/30
                  [&::-webkit-slider-thumb]:cursor-pointer
                  [&::-webkit-slider-thumb]:transition-transform
                  [&::-webkit-slider-thumb]:hover:scale-110
                  [&::-moz-range-thumb]:w-5
                  [&::-moz-range-thumb]:h-5
                  [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:bg-gradient-to-br
                  [&::-moz-range-thumb]:from-blue-500
                  [&::-moz-range-thumb]:to-blue-600
                  [&::-moz-range-thumb]:cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-slate-500" />
                  透明度
                </label>
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-2.5 py-0.5 rounded-full">
                  {Math.round(config.opacity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(config.opacity * 100)}
                onChange={(e) =>
                  setConfig("opacity", Number(e.target.value) / 100)
                }
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-5
                  [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-gradient-to-br
                  [&::-webkit-slider-thumb]:from-blue-500
                  [&::-webkit-slider-thumb]:to-blue-600
                  [&::-webkit-slider-thumb]:shadow-lg
                  [&::-webkit-slider-thumb]:shadow-blue-500/30
                  [&::-webkit-slider-thumb]:cursor-pointer
                  [&::-webkit-slider-thumb]:transition-transform
                  [&::-webkit-slider-thumb]:hover:scale-110
                  [&::-moz-range-thumb]:w-5
                  [&::-moz-range-thumb]:h-5
                  [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:bg-gradient-to-br
                  [&::-moz-range-thumb]:from-blue-500
                  [&::-moz-range-thumb]:to-blue-600
                  [&::-moz-range-thumb]:cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-slate-500" />
                  旋转角度
                </label>
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-2.5 py-0.5 rounded-full">
                  {config.rotation}°
                </span>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                value={config.rotation}
                onChange={(e) => setConfig("rotation", Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-5
                  [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-gradient-to-br
                  [&::-webkit-slider-thumb]:from-blue-500
                  [&::-webkit-slider-thumb]:to-blue-600
                  [&::-webkit-slider-thumb]:shadow-lg
                  [&::-webkit-slider-thumb]:shadow-blue-500/30
                  [&::-webkit-slider-thumb]:cursor-pointer
                  [&::-webkit-slider-thumb]:transition-transform
                  [&::-webkit-slider-thumb]:hover:scale-110
                  [&::-moz-range-thumb]:w-5
                  [&::-moz-range-thumb]:h-5
                  [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:bg-gradient-to-br
                  [&::-moz-range-thumb]:from-blue-500
                  [&::-moz-range-thumb]:to-blue-600
                  [&::-moz-range-thumb]:cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
