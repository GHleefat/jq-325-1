import { useCallback, useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useWatermarkStore } from '@/store/watermarkStore';

interface PhotoUploaderProps {
  compact?: boolean;
  className?: string;
}

export default function PhotoUploader({ compact = false, className }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const addPhotos = useWatermarkStore((s) => s.addPhotos);

  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      await addPhotos(files);
    },
    [addPhotos],
  );

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
      e.target.value = '';
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  if (compact) {
    return (
      <div className={cn('relative inline-block', className)}>
        <button
          type="button"
          onClick={handleClick}
          className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Upload className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
          <span>添加照片</span>
        </button>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleChange}
          className="sr-only"
        />
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        'group relative flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed px-6 py-14 transition-all duration-300',
        isDragging
          ? 'border-blue-500 bg-blue-500/10 scale-[1.01] shadow-xl shadow-blue-500/20'
          : 'border-slate-300 bg-slate-50/50 hover:border-blue-400 hover:bg-blue-500/5 hover:shadow-lg',
        className,
      )}
    >
      <div
        className={cn(
          'relative flex h-20 w-20 items-center justify-center rounded-2xl transition-all duration-300',
          isDragging
            ? 'bg-gradient-to-br from-blue-600 to-blue-400 shadow-lg shadow-blue-500/40 scale-110'
            : 'bg-gradient-to-br from-slate-200 to-slate-100 group-hover:from-blue-100 group-hover:to-blue-50 group-hover:scale-105',
        )}
      >
        <Upload
          className={cn(
            'h-10 w-10 transition-all duration-300',
            isDragging ? 'text-white animate-bounce' : 'text-slate-500 group-hover:text-blue-500',
          )}
        />
      </div>

      <div className="text-center">
        <p
          className={cn(
            'text-base font-semibold transition-colors duration-200',
            isDragging ? 'text-blue-600' : 'text-slate-700 group-hover:text-blue-600',
          )}
        >
          {isDragging ? '松开鼠标上传照片' : '拖拽照片到此处'}
        </p>
        <p className="mt-1.5 text-sm text-slate-500">
          或 <span className="font-medium text-blue-500 underline-offset-2 group-hover:underline">点击选择文件</span>
        </p>
        <p className="mt-2 text-xs text-slate-400">支持 JPG、PNG、WebP 等格式，可多选</p>
      </div>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleChange}
        className="sr-only"
      />
    </div>
  );
}
