import { Circle } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  useWatermarkStore,
  type WatermarkPosition,
} from '@/store/watermarkStore'

const positions: { key: WatermarkPosition; row: number; col: number }[] = [
  { key: 'top-left', row: 0, col: 0 },
  { key: 'top-center', row: 0, col: 1 },
  { key: 'top-right', row: 0, col: 2 },
  { key: 'center-left', row: 1, col: 0 },
  { key: 'center', row: 1, col: 1 },
  { key: 'center-right', row: 1, col: 2 },
  { key: 'bottom-left', row: 2, col: 0 },
  { key: 'bottom-center', row: 2, col: 1 },
  { key: 'bottom-right', row: 2, col: 2 },
]

export default function PositionPicker() {
  const position = useWatermarkStore((s) => s.config.position)
  const setConfig = useWatermarkStore((s) => s.setConfig)

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
        水印位置
      </label>
      <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 p-3 border border-slate-200/60 dark:border-slate-700/60">
        {positions.map(({ key }) => {
          const isActive = position === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => setConfig('position', key)}
              className={cn(
                'relative aspect-square rounded-lg flex items-center justify-center transition-all duration-300',
                'bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50',
                'hover:border-amber-300 dark:hover:border-amber-400/60 hover:shadow-sm',
                isActive && [
                  'border-amber-400 dark:border-amber-400',
                  'bg-amber-50 dark:bg-amber-500/10',
                  'shadow-[0_0_0_3px_rgba(251,191,36,0.18)]',
                ]
              )}
            >
              {isActive ? (
                <>
                  <span className="absolute inset-0 rounded-lg animate-ping bg-amber-400/25" />
                  <Circle
                    className="relative w-4 h-4 fill-amber-500 text-amber-500 drop-shadow-[0_0_6px_rgba(251,191,36,0.7)]"
                    strokeWidth={1.5}
                  />
                </>
              ) : (
                <Circle className="w-2.5 h-2.5 fill-slate-300 text-slate-300 dark:fill-slate-600 dark:text-slate-600" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
