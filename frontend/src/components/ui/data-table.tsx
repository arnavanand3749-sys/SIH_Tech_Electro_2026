import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface DataTableProps extends HTMLAttributes<HTMLDivElement> {
  columns: { key: string; label: string; render?: (row: any) => React.ReactNode }[];
  data: any[];
}

export const DataTable = forwardRef<HTMLDivElement, DataTableProps>(
  ({ className, columns, data, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 shadow-xl", className)} {...props}>
        <table className="w-full text-xs text-left text-slate-200">
          <thead className="bg-slate-950/80 text-slate-400 font-extrabold uppercase tracking-wider text-[10px] border-b border-slate-800">
            <tr>
              {columns.map(col => (
                <th key={col.key} className="px-5 py-3.5">{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-slate-500 font-medium italic">
                  No records found in this view.
                </td>
              </tr>
            ) : (
              data.map((row, i) => (
                <tr key={row.id || i} className="hover:bg-slate-850/40 transition-colors">
                  {columns.map(col => (
                    <td key={col.key} className="px-5 py-3.5">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  }
);
DataTable.displayName = "DataTable";
