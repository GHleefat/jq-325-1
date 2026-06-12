import { Bold, Italic, Type } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useWatermarkStore } from '@/store/watermarkStore'

const FONT_OPTIONS = [
  'Inter',
  'Playfair Display',
  'Arial',
  'Georgia',
  'SimHei',
]

export default function TextWatermarkForm() {
  const text = useWatermarkStore((s) => s.config.text)
  const setTextConfig = useWatermarkStore((s) => s.setTextConfig)

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
          <Type className="w-4 h-4 text-slate-500" />
          水印内容
        </label>
        <input
          type="text"
          value={text.content}
          onChange={(e) => setTextConfig('content', e.target.value)}
          placeholder="输入水印文字..."
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 dark:focus:border-blue-500 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          字体
        </label>
        <div className="relative">
          <select
            value={text.fontFamily}
            onChange={(e) => setTextConfig('fontFamily', e.target.value)}
            className="w-full appearance-none px-4 py-2.5 pr-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 dark:focus:border-blue-500 transition-all cursor-pointer"
          >
            {FONT_OPTIONS.map((font) => (
              <option key={font} value={font} style={{ fontFamily: font }}>
                {font}
              </option>
            ))}
          </select>
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
            字号
          </label>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-2.5 py-0.5 rounded-full">
            {text.fontSize}px
          </span>
        </div>
        <input
          type="range"
          min={12}
          max={120}
          value={text.fontSize}
          onChange={(e) => setTextConfig('fontSize', Number(e.target.value))}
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
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          颜色
        </label>
        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              type="color"
              value={text.color}
              onChange={(e) => setTextConfig('color', e.target.value)}
              className="w-12 h-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 cursor-pointer overflow-hidden bg-transparent p-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-xl [&::-webkit-color-swatch]:border-0"
            />
          </div>
          <input
            type="text"
            value={text.color}
            onChange={(e) => setTextConfig('color', e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 font-mono text-sm uppercase focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 dark:focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          字体样式
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTextConfig('bold', !text.bold)}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border transition-all duration-200 font-medium text-sm',
              text.bold
                ? 'border-blue-400 bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            )}
          >
            <Bold className="w-4 h-4" strokeWidth={text.bold ? 3 : 2} />
            加粗
          </button>
          <button
            type="button"
            onClick={() => setTextConfig('italic', !text.italic)}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border transition-all duration-200 font-medium text-sm',
              text.italic
                ? 'border-blue-400 bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            )}
          >
            <Italic className="w-4 h-4" strokeWidth={text.italic ? 3 : 2} />
            斜体
          </button>
        </div>
      </div>
    </div>
  )
}
