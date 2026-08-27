import { cn } from '@/lib/utils';
import { Check, Clock, X, AlertTriangle, ShieldCheck } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export interface WorkflowStep {
  id: string;
  name: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
  department?: string;
  startedAt?: string;
  completedAt?: string;
  error?: string;
}

export function StatusTracker({ steps }: { steps: WorkflowStep[] }) {
  if (!steps || steps.length === 0) {
    return (
      <div className="py-4 text-center text-slate-500 text-xs font-mono">
        Configuring workflow pipeline steps...
      </div>
    );
  }

  const completedCount = steps.filter(s => s.status === 'COMPLETED').length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);

  return (
    <div className="py-4">
      {/* Overall Progress Summary Bar */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-300">Verification Progress:</span>
          <span className="text-xs font-mono font-bold text-emerald-400">{completedCount} of {steps.length} Steps Verified ({progressPercent}%)</span>
        </div>
        <div className="w-36 h-2 bg-slate-950 rounded-full border border-slate-800 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Horizontal Step Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {steps.map((step, index) => {
          const isCompleted = step.status === 'COMPLETED';
          const isFailed = step.status === 'FAILED';
          const isInProgress = step.status === 'IN_PROGRESS';
          
          return (
            <div 
              key={step.id || index} 
              className={cn(
                "p-3 rounded-xl border transition-all duration-300 flex flex-col justify-between",
                isCompleted 
                  ? "bg-emerald-950/20 border-emerald-500/40 shadow-sm" 
                  : isFailed
                  ? "bg-rose-950/30 border-rose-500/50 shadow-sm"
                  : isInProgress
                  ? "bg-blue-950/30 border-blue-500/60 shadow-md ring-1 ring-blue-500/40 animate-pulse"
                  : "bg-[#070D18] border-[#182845] opacity-60"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  Step 0{index + 1}
                </span>
                <div 
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                    isCompleted ? "bg-emerald-500 text-slate-950" :
                    isFailed ? "bg-rose-500 text-white" :
                    isInProgress ? "bg-blue-500 text-white animate-spin" :
                    "bg-slate-800 text-slate-500"
                  )}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> :
                   isFailed ? <X className="w-3.5 h-3.5 stroke-[3]" /> :
                   isInProgress ? <Clock className="w-3.5 h-3.5" /> :
                   <span>{index + 1}</span>}
                </div>
              </div>

              <div>
                <p className={cn(
                  "text-xs font-bold line-clamp-1 mb-0.5",
                  isCompleted ? "text-emerald-300" :
                  isFailed ? "text-rose-300" :
                  isInProgress ? "text-blue-300" :
                  "text-slate-400"
                )}>
                  {step.name}
                </p>
                {step.department && (
                  <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block">
                    ⚡ {step.department}
                  </span>
                )}
              </div>

              <div className="mt-2 pt-2 border-t border-slate-800/60 flex items-center justify-between">
                <span className={cn(
                  "text-[9px] uppercase font-bold tracking-wider",
                  isCompleted ? "text-emerald-400" :
                  isFailed ? "text-rose-400" :
                  isInProgress ? "text-blue-400 animate-pulse font-extrabold" :
                  "text-slate-500"
                )}>
                  {isCompleted ? '✓ Verified' : isFailed ? '✕ Flagged' : isInProgress ? '● In Progress' : '⏳ Pending'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

