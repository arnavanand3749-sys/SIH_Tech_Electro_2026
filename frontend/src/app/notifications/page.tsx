'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { API } from '@/lib/api';
import {
  Bell,
  Check,
  CheckCheck,
  Info,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Send,
  PlusCircle,
  RefreshCw,
  Radio,
  Filter,
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

const ALERT_PRESETS = [
  {
    title: '⚠️ SLA Warning: Verification SLA Exceeded (48h)',
    message: 'National Merit Scholarship APP-SCHO-88291 has reached 80% of mandated processing SLA. Automatic escalation triggered to supervisory officer.',
    type: 'WARNING'
  },
  {
    title: '🎉 DBT Disbursement Sanctioned: ₹50,000 Credited',
    message: 'Direct Benefit Transfer (DBT) has been dispatched through NPCI PFMS gateway to your linked Aadhaar bank account ending in 9341.',
    type: 'SUCCESS'
  },
  {
    title: '🚨 NPCI Bank Bridge Circuit Breaker Tripped',
    message: 'The Bank Verification API experienced intermittent timeouts (0% response). Requests have been routed to the retry exception queue.',
    type: 'ERROR'
  },
  {
    title: '🔒 DPDP Consent Authorization Notice',
    message: 'State Bhulekh Land Records has requested read-only access to verify farm ownership and survey coordinates for PM-KISAN support.',
    type: 'INFO'
  },
  {
    title: '⚡ AI Schema Normalization Completed',
    message: 'New data mapping rules approved for DigiLocker student records. 100% field alignment with Common Government Standard.',
    type: 'SUCCESS'
  }
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [showDispatchModal, setShowDispatchModal] = useState(false);
  const [dispatching, setDispatching] = useState(false);
  const [successBanner, setSuccessBanner] = useState('');

  // Form fields
  const [alertTitle, setAlertTitle] = useState(ALERT_PRESETS[0].title);
  const [alertMessage, setAlertMessage] = useState(ALERT_PRESETS[0].message);
  const [alertType, setAlertType] = useState(ALERT_PRESETS[0].type);
  const [isBroadcast, setIsBroadcast] = useState(true);

  const fetchNotifications = async () => {
    try {
      const data = await API.get('/notifications');
      setNotifications(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id: string) => {
    await API.patch(`/notifications/${id}/read`, {});
    fetchNotifications();
  };

  const markAllRead = async () => {
    await API.patch('/notifications/read-all', {});
    fetchNotifications();
  };

  const handleDispatchAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    setDispatching(true);
    try {
      if (isBroadcast) {
        await API.post('/notifications/broadcast', {
          title: alertTitle,
          message: alertMessage,
          type: alertType
        });
        setSuccessBanner('Broadcast alert dispatched to all registered users!');
      } else {
        await API.post('/notifications', {
          title: alertTitle,
          message: alertMessage,
          type: alertType
        });
        setSuccessBanner('Alert notification delivered successfully!');
      }
      setShowDispatchModal(false);
      fetchNotifications();
      setTimeout(() => setSuccessBanner(''), 5000);
    } catch (e) {
      console.error(e);
    } finally {
      setDispatching(false);
    }
  };

  const applyPreset = (preset: typeof ALERT_PRESETS[0]) => {
    setAlertTitle(preset.title);
    setAlertMessage(preset.message);
    setAlertType(preset.type);
  };

  const typeIcon = (type: string) => {
    switch (type) {
      case 'SUCCESS':
        return <CheckCircle className="h-5 w-5 text-emerald-400" />;
      case 'WARNING':
        return <AlertTriangle className="h-5 w-5 text-amber-400" />;
      case 'ERROR':
        return <AlertCircle className="h-5 w-5 text-rose-500" />;
      default:
        return <Info className="h-5 w-5 text-indigo-400" />;
    }
  };

  const typeBorder = (type: string, isRead: boolean) => {
    if (isRead) return 'border-slate-850 opacity-60';
    switch (type) {
      case 'SUCCESS':
        return 'border-l-4 border-l-emerald-500 border-slate-800 bg-slate-900 shadow-lg';
      case 'WARNING':
        return 'border-l-4 border-l-amber-500 border-slate-800 bg-slate-900 shadow-lg';
      case 'ERROR':
        return 'border-l-4 border-l-rose-500 border-slate-800 bg-slate-900 shadow-lg';
      default:
        return 'border-l-4 border-l-indigo-500 border-slate-800 bg-slate-900 shadow-lg';
    }
  };

  const filtered = notifications.filter((n) => {
    if (filterType === 'ALL') return true;
    return n.type === filterType;
  });

  const unreadCount = notifications.filter((n: any) => !n.isRead).length;

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[10px] font-bold uppercase tracking-widest mb-2">
            <Bell className="h-3.5 w-3.5" /> Real-Time Event & Alert Center
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white mb-1">Notifications & Alert Center</h1>
          <p className="text-slate-400 text-xs">
            {unreadCount > 0
              ? `${unreadCount} unread high-priority alert(s) across departments.`
              : 'All caught up — no unread alerts.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setShowDispatchModal(true)}
            className="bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-black text-xs py-2 px-4 rounded-xl border-0 shadow-lg flex items-center gap-1.5"
          >
            <Send className="h-3.5 w-3.5 text-slate-950" /> Dispatch New Alert
          </Button>

          {unreadCount > 0 && (
            <Button
              onClick={markAllRead}
              className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 text-xs py-2 px-3 rounded-xl"
            >
              <CheckCheck className="h-3.5 w-3.5 mr-1.5" /> Mark All Read
            </Button>
          )}

          <Button
            onClick={fetchNotifications}
            className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 text-xs py-2 px-3 rounded-xl"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Success banner */}
      {successBanner && (
        <div className="mb-6 p-4 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 rounded-2xl text-xs flex items-center gap-2 shadow-lg animate-in fade-in">
          <CheckCircle className="h-4 w-4 text-emerald-400 flex-shrink-0" />
          <span>{successBanner}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        {['ALL', 'WARNING', 'SUCCESS', 'ERROR', 'INFO'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
              filterType === type
                ? 'bg-gold text-slate-950 shadow-md font-black'
                : 'bg-slate-900 border border-slate-850 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <span>{type}</span>
            <span className="text-[10px] opacity-75 font-mono">
              (
              {type === 'ALL'
                ? notifications.length
                : notifications.filter((n) => n.type === type).length}
              )
            </span>
          </button>
        ))}
      </div>

      {/* Notifications list */}
      {loading ? (
        <div className="text-center py-16 text-slate-500 text-xs">Loading alert messages...</div>
      ) : filtered.length === 0 ? (
        <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
          <CardContent className="py-16 text-center">
            <Bell className="h-12 w-12 text-slate-700 mx-auto mb-4" />
            <h3 className="text-base font-bold text-white mb-1">No Alerts in this Category</h3>
            <p className="text-slate-400 text-xs max-w-md mx-auto mb-4">
              Try switching filters or click &quot;Dispatch New Alert&quot; to test sending notifications.
            </p>
            <Button
              onClick={() => setShowDispatchModal(true)}
              className="bg-gold text-slate-950 font-bold text-xs py-2 px-4 rounded-xl hover:bg-yellow-500"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" /> Dispatch Test Alert
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3 max-w-4xl">
          {filtered.map((notif: any) => (
            <div
              key={notif.id}
              className={`p-4 rounded-2xl border flex gap-4 items-start transition-all duration-200 ${typeBorder(
                notif.type,
                notif.isRead
              )}`}
            >
              <div className="mt-0.5 flex-shrink-0">{typeIcon(notif.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    className={`font-black text-sm ${
                      notif.isRead ? 'text-slate-400' : 'text-white'
                    }`}
                  >
                    {notif.title}
                  </h3>
                  <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
                    {notif.type}
                  </span>
                </div>
                <p
                  className={`text-xs mt-1.5 leading-relaxed ${
                    notif.isRead ? 'text-slate-500' : 'text-slate-300 font-medium'
                  }`}
                >
                  {notif.message}
                </p>
                <div className="mt-2 text-[10px] flex items-center gap-4 text-slate-500 font-mono">
                  <span>{formatDate(notif.createdAt)}</span>
                  {notif.relatedApplicationId && (
                    <Link
                      href={`/application/${notif.relatedApplicationId}`}
                      className="text-gold hover:underline font-bold flex items-center gap-1"
                    >
                      Inspect Application Dossier <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </div>
              {!notif.isRead && (
                <Button
                  size="sm"
                  onClick={() => markAsRead(notif.id)}
                  className="bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-[10px] py-1 px-3 rounded-xl flex-shrink-0"
                >
                  <Check className="h-3 w-3 mr-1" /> Mark Read
                </Button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── Modal: Dispatch New Alert Message ── */}
      <Modal
        isOpen={showDispatchModal}
        onClose={() => setShowDispatchModal(false)}
        title="📢 Dispatch Interoperability Alert / Broadcast"
      >
        <form onSubmit={handleDispatchAlert} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Quick Presets
            </label>
            <div className="grid grid-cols-1 gap-1.5 max-h-36 overflow-y-auto pr-1">
              {ALERT_PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className="text-left px-3 py-2 rounded-xl bg-slate-950 border border-slate-850 hover:border-gold/40 text-[11px] text-slate-300 font-semibold truncate transition"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Priority Classification"
              options={[
                { value: 'WARNING', label: '⚠️ WARNING (SLA / Verification)' },
                { value: 'SUCCESS', label: '✅ SUCCESS (Payout / Approved)' },
                { value: 'ERROR', label: '🚨 ERROR (Circuit Breaker / Rejection)' },
                { value: 'INFO', label: 'ℹ️ INFO (General / DPDP)' },
              ]}
              value={alertType}
              onChange={(e) => setAlertType(e.target.value)}
            />

            <Select
              label="Target Audience"
              options={[
                { value: 'broadcast', label: '🌐 Broadcast to All Users' },
                { value: 'direct', label: '👤 Deliver to Current User' },
              ]}
              value={isBroadcast ? 'broadcast' : 'direct'}
              onChange={(e) => setIsBroadcast(e.target.value === 'broadcast')}
            />
          </div>

          <Input
            label="Alert Headline"
            value={alertTitle}
            onChange={(e) => setAlertTitle(e.target.value)}
            placeholder="e.g. Action Required on Scheme Application"
            required
          />

          <div className="w-full">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Message Body Details
            </label>
            <textarea
              className="w-full h-24 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 resize-none font-mono leading-relaxed"
              value={alertMessage}
              onChange={(e) => setAlertMessage(e.target.value)}
              placeholder="Enter message details..."
              required
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button
              type="button"
              onClick={() => setShowDispatchModal(false)}
              className="bg-slate-950 border border-slate-800 text-slate-400 hover:text-white text-xs px-4 py-2 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={dispatching}
              className="bg-gradient-to-r from-gold to-yellow-600 hover:from-yellow-500 hover:to-gold text-slate-950 font-black text-xs px-5 py-2 rounded-xl border-0 shadow-md flex items-center gap-1.5"
            >
              <Send className="h-3.5 w-3.5 text-slate-950" />
              <span>{dispatching ? 'Dispatching...' : 'Send Alert Message'}</span>
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
