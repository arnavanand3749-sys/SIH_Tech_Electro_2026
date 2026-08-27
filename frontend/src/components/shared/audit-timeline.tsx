'use client';
import { CheckCircle2, XCircle, Info, FileText, Send, ShieldCheck, Clock, AlertTriangle, Gavel } from 'lucide-react';
import { formatDate } from '@/lib/utils';

const actionMeta: Record<string, { label: string; icon: JSX.Element; color: string; bg: string; border: string }> = {
  APPLICATION_CREATED: {
    label: 'Application Filed',
    icon: <FileText className="h-3.5 w-3.5" />,
    color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30'
  },
  APPLICATION_SUBMITTED: {
    label: 'Submitted for Verification',
    icon: <Send className="h-3.5 w-3.5" />,
    color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30'
  },
  WORKFLOW_INITIATED: {
    label: 'Interop Workflow Initiated',
    icon: <ShieldCheck className="h-3.5 w-3.5" />,
    color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30'
  },
  APPLICATION_APPROVED: {
    label: 'Sanctioned & Approved',
    icon: <Gavel className="h-3.5 w-3.5" />,
    color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30'
  },
  APPLICATION_REJECTED: {
    label: 'Rejected by Officer',
    icon: <XCircle className="h-3.5 w-3.5" />,
    color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30'
  },
  CONSENT_GRANTED: {
    label: 'DPDP Consent Authorized',
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
    color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30'
  },
  DATA_CONFLICT_DETECTED: {
    label: 'Data Discrepancy Detected',
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
    color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/30'
  },
  DATA_CONFLICT_RESOLVED: {
    label: 'Conflict Resolved',
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
    color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30'
  },
};

function getFallbackMeta(action: string, success: boolean) {
  return {
    label: action.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    icon: success ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />,
    color: success ? 'text-emerald-400' : 'text-rose-400',
    bg: success ? 'bg-emerald-500/10' : 'bg-rose-500/10',
    border: success ? 'border-emerald-500/30' : 'border-rose-500/30'
  };
}

export const AuditTimeline = ({ events }: { events: any[] }) => {
  if (!events || events.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500 text-xs">
        <Clock className="h-6 w-6 mx-auto mb-2 opacity-40" />
        <p>No audit events recorded yet.</p>
        <p className="mt-1 opacity-60">Events will appear here as your application progresses.</p>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {events.map((event, i) => {
        const meta = actionMeta[event.action] || getFallbackMeta(event.action, event.success !== false);
        let details: any = null;
        try { details = event.details ? JSON.parse(event.details) : null; } catch {}

        return (
          <div key={event.id || i} className="flex gap-3 group">
            {/* Timeline line */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div className={`h-7 w-7 rounded-full flex items-center justify-center ${meta.bg} border ${meta.border} ${meta.color} z-10`}>
                {meta.icon}
              </div>
              {i !== events.length - 1 && (
                <div className="w-px flex-1 bg-slate-800 my-1" />
              )}
            </div>

            {/* Content */}
            <div className={`pb-4 flex-1 min-w-0 ${i === 0 ? 'pt-0' : 'pt-0'}`}>
              <div className="flex items-start justify-between gap-2 mb-0.5">
                <p className={`text-xs font-bold ${meta.color}`}>{meta.label}</p>
                <span className="text-[10px] text-slate-600 font-mono flex-shrink-0">{formatDate(event.timestamp || event.createdAt)}</span>
              </div>

              {details && (
                <div className="mt-1.5 space-y-0.5">
                  {details.applicationNumber && (
                    <p className="text-[11px] text-slate-400">
                      Ref: <span className="font-mono font-bold text-slate-300">{details.applicationNumber}</span>
                    </p>
                  )}
                  {details.type && (
                    <p className="text-[11px] text-slate-500">
                      Type: <span className="text-slate-400">{details.type.replace(/_/g, ' ')}</span>
                    </p>
                  )}
                  {details.workflowName && (
                    <p className="text-[11px] text-slate-500">
                      Workflow: <span className="text-slate-400">{details.workflowName}</span>
                    </p>
                  )}
                  {details.officerId && (
                    <p className="text-[11px] text-slate-500">
                      Officer: <span className="font-mono text-slate-400">{details.officerId.slice(0, 8)}…</span>
                    </p>
                  )}
                  {details.sanctionedAt && (
                    <p className="text-[11px] text-emerald-500/80">
                      ✓ Payout disbursement authorized
                    </p>
                  )}
                  {details.rejectedAt && (
                    <p className="text-[11px] text-rose-500/80">
                      ✗ Application closed — no benefit disbursed
                    </p>
                  )}
                </div>
              )}

              {event.departmentName && (
                <p className="text-[10px] text-slate-600 mt-1">Department: {event.departmentName}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
