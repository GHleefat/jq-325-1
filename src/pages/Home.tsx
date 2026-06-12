import { Droplets } from "lucide-react";
import PhotoList from "@/components/PhotoList";
import PreviewCanvas from "@/components/PreviewCanvas";
import WatermarkPanel from "@/components/WatermarkPanel";
import ExportToolbar from "@/components/ExportToolbar";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-50 via-primary-50/30 to-accent-50/40">
      <div className="pointer-events-none absolute inset-0 opacity-60 bg-texture-paper" />
      <div className="pointer-events-none absolute inset-0 opacity-40 bg-texture-grid" />
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent-500/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-white/40 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1680px] flex-col px-3 py-4 sm:px-5 sm:py-6">
        <header className="mb-5 flex shrink-0 items-center justify-between sm:mb-6">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-primary shadow-lg shadow-primary-500/25">
              <div className="absolute inset-[2px] rounded-[14px] bg-gradient-to-br from-white/20 to-transparent" />
              <Droplets
                className="relative h-5.5 w-5.5 text-white"
                strokeWidth={2.2}
              />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">
                Watermark Studio
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                批量水印工具 · 纯本地处理 · 隐私安全
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-white/60 bg-white/60 px-3 py-1.5 text-xs text-slate-500 shadow-sm backdrop-blur sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            所有操作在本地浏览器完成
          </div>
        </header>

        <main className="relative flex-1 pb-32">
          <div className="grid h-full min-h-[600px] grid-cols-12 gap-4 sm:gap-5">
            <div className="col-span-12 lg:col-span-3 xl:col-span-3">
              <div className="h-full min-h-[560px]">
                <PhotoList />
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6 xl:col-span-6">
              <div className="h-full min-h-[560px]">
                <PreviewCanvas />
              </div>
            </div>

            <div className="col-span-12 lg:col-span-3 xl:col-span-3">
              <div className="h-full min-h-[560px]">
                <WatermarkPanel />
              </div>
            </div>
          </div>
        </main>
      </div>

      <ExportToolbar />
    </div>
  );
}
