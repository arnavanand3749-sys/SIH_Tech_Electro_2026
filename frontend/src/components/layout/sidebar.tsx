'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { cn } from '@/lib/utils';
import {
  Home,
  FileText,
  Shield,
  Bell,
  AlertTriangle,
  Activity,
  Database,
  GitMerge,
  FolderOpen,
  Sparkles,
  ChevronRight,
  Layers,
  CheckCircle2
} from 'lucide-react';

export function Sidebar() {
  const { user } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const links = {
    CITIZEN: [
      { href: '/dashboard', label: 'Citizen Services Hub', icon: Home },
      { href: '/apply', label: 'National Schemes Registry', icon: FolderOpen },
      { href: '/consent', label: 'DPDP Consent Manager', icon: Shield },
      { href: '/notifications', label: 'Official Alerts & Notices', icon: Bell },
    ],
    OFFICER: [
      { href: '/officer/dashboard', label: 'Verification & Sanction', icon: Home },
      { href: '/officer/applications', label: 'Application Inventory', icon: FolderOpen },
      { href: '/officer/conflicts', label: 'Data Quality Audits', icon: AlertTriangle },
    ],
    ADMIN: [
      { href: '/admin/dashboard', label: 'National Gateway Telemetry', icon: Activity },
      { href: '/admin/workflows', label: 'Workflow Engine Config', icon: GitMerge },
      { href: '/admin/schema-mapping', label: 'Interoperability Schema', icon: Database },
      { href: '/admin/audit', label: 'Official Audit Trail', icon: FileText },
    ]
  };

  const navLinks = links[user.role] || [];

  return (
    <aside className="w-64 bg-[#0A1426] border-r border-[#182845] min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between">
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between px-3 mb-3">
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
              {user.role} PORTAL MENU
            </span>
          </div>

          <nav className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive =
                pathname === link.href ||
                (link.href === '/apply' && pathname.startsWith('/apply'));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors group',
                    isActive
                      ? 'bg-[#1D4ED8] text-white font-bold shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-[#0E1A30]'
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={cn("h-4 w-4", isActive ? "text-white" : "text-slate-400 group-hover:text-white")} />
                    <span>{link.label}</span>
                  </div>
                  {isActive && <ChevronRight className="h-3.5 w-3.5 text-white" />}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Official Gov Identity Footer */}
      <div className="p-3 bg-[#0E1A30] border border-[#182845] rounded-lg">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-semibold text-slate-400">Authenticated Role</span>
          <span className="text-[9px] uppercase font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-1.5 py-0.2 rounded">
            {user.role}
          </span>
        </div>
        <p className="text-xs text-white font-medium truncate mt-0.5">{user.email}</p>
      </div>
    </aside>
  );
}
