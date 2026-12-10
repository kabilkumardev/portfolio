import { Activity, BookOpen, FileCheck2, LayoutGrid } from 'lucide-react';
import type { ProjectVisualVariant } from '../../../types/portfolio';

interface ProjectVisualProps {
  variant: ProjectVisualVariant;
}

export function ProjectVisual({ variant }: ProjectVisualProps) {
  if (variant === 'nms') {
    return (
      <div
        aria-hidden="true"
        className="relative h-40 w-full overflow-hidden rounded-lg border border-cyan-400/25 bg-[#050b1c] p-4"
      >
        <div className="cyber-grid-pattern absolute inset-0 opacity-45" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] text-cyan-300">
              <Activity className="h-3.5 w-3.5" />
              NMS_TELEMETRY_MATRIX
            </span>
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#00f0ff]" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded border border-cyan-400/25 bg-cyan-400/10 p-2">
              <div className="h-1.5 w-8 rounded bg-cyan-300/70" />
              <div className="mt-2 h-6 w-full rounded bg-gradient-to-t from-cyan-400/30 to-transparent" />
            </div>
            <div className="rounded border border-purple-400/25 bg-purple-400/10 p-2">
              <div className="h-1.5 w-10 rounded bg-purple-300/70" />
              <div className="mt-2 flex items-end gap-1">
                <span className="h-3 w-2 rounded-sm bg-cyan-300/70" />
                <span className="h-5 w-2 rounded-sm bg-purple-300/80" />
                <span className="h-4 w-2 rounded-sm bg-cyan-300/70" />
                <span className="h-6 w-2 rounded-sm bg-pink-300/80" />
              </div>
            </div>
            <div className="rounded border border-blue-400/25 bg-blue-400/10 p-2">
              <div className="h-1.5 w-7 rounded bg-blue-300/70" />
              <div className="font-mono-code mt-2 text-[10px] text-cyan-200">&gt; go cli</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'loan') {
    return (
      <div
        aria-hidden="true"
        className="relative h-40 w-full overflow-hidden rounded-lg border border-purple-400/25 bg-[#0a081d] p-4"
      >
        <div className="cyber-grid-pattern absolute inset-0 opacity-40" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] text-purple-300">
              <FileCheck2 className="h-3.5 w-3.5" />
              MULTI_STEP_WORKFLOW
            </span>
            <span className="font-mono-code text-[10px] text-purple-200">STEP 01-03</span>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-300 shadow-[0_0_8px_#a855f7]" />
              <span className="h-0.5 flex-1 bg-gradient-to-r from-purple-400 to-cyan-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#00f0ff]" />
              <span className="h-0.5 flex-1 bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full border border-purple-300/60" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-8 rounded border border-purple-400/25 bg-purple-500/10 p-2">
                <div className="h-1.5 w-12 rounded bg-purple-300/70" />
              </div>
              <div className="h-8 rounded border border-cyan-400/25 bg-cyan-500/10 p-2">
                <div className="h-1.5 w-10 rounded bg-cyan-300/70" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'lms') {
    return (
      <div
        aria-hidden="true"
        className="relative h-40 w-full overflow-hidden rounded-lg border border-blue-400/25 bg-[#060c1f] p-4"
      >
        <div className="cyber-grid-pattern absolute inset-0 opacity-40" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] text-blue-300">
              <BookOpen className="h-3.5 w-3.5" />
              LEARNING_DELIVERY_UI
            </span>
            <span className="h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_8px_#3b82f6]" />
          </div>

          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-4 space-y-1.5 rounded border border-blue-400/25 bg-blue-500/10 p-2">
              <div className="h-1.5 w-full rounded bg-blue-300/70" />
              <div className="h-1.5 w-4/5 rounded bg-blue-300/40" />
              <div className="h-1.5 w-3/5 rounded bg-blue-300/30" />
            </div>
            <div className="col-span-8 rounded border border-cyan-400/25 bg-cyan-500/10 p-2">
              <div className="h-2 w-16 rounded bg-cyan-300/75" />
              <div className="mt-2 h-8 rounded border border-white/10 bg-white/5" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative h-40 w-full overflow-hidden rounded-lg border border-pink-400/25 bg-[#12081c] p-4"
    >
      <div className="cyber-grid-pattern absolute inset-0 opacity-40" />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] text-pink-300">
            <LayoutGrid className="h-3.5 w-3.5" />
            MODULAR_CMS_BLOCKS
          </span>
          <span className="h-2 w-2 rounded-full bg-pink-400 shadow-[0_0_8px_#ec4899]" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded border border-pink-400/25 bg-pink-500/10 p-2">
            <div className="h-2 w-14 rounded bg-pink-300/75" />
            <div className="mt-2 h-1.5 w-full rounded bg-white/20" />
            <div className="mt-1 h-1.5 w-4/5 rounded bg-white/15" />
          </div>
          <div className="space-y-1.5 rounded border border-purple-400/25 bg-purple-500/10 p-2">
            <div className="h-3 w-full rounded bg-purple-300/35" />
            <div className="h-3 w-full rounded bg-cyan-300/30" />
          </div>
        </div>
      </div>
    </div>
  );
}
