import { Card, CardContent } from './card';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function StatCard({ title, value, icon, trend, trendValue, className }: any) {
  return (
    <Card className={cn("hover:border-[#2D4A77] transition-colors", className)}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase font-mono tracking-wider font-semibold text-slate-400">
              {title}
            </p>
            <p className="text-2xl font-bold mt-1 text-white tracking-tight">
              {value}
            </p>
          </div>
          <div className="p-3 bg-[#0A1426] border border-[#182845] rounded-lg text-blue-400">
            {icon}
          </div>
        </div>
        {trend && (
          <div className="mt-3 pt-2 border-t border-[#182845] flex items-center text-xs">
            {trend === 'up' ? (
              <span className="text-emerald-400 font-semibold flex items-center bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded text-[10px]">
                <ArrowUpRight className="h-3 w-3 mr-0.5" /> {trendValue}
              </span>
            ) : (
              <span className="text-rose-400 font-semibold flex items-center bg-rose-950/40 border border-rose-800/40 px-2 py-0.5 rounded text-[10px]">
                <ArrowDownRight className="h-3 w-3 mr-0.5" /> {trendValue}
              </span>
            )}
            <span className="text-slate-500 ml-2 text-[10px] font-mono">Real-time Telemetry</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
