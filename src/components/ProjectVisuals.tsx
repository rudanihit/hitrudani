import { useState } from 'react';
import {
  BarChart3,
  Gift,
  Database,
  Image as ImageIcon,
  Lock,
  MessageSquare,
  Shield,
  ShoppingBag,
  Upload,
  Users,
  Video,
} from 'lucide-react';

export function IceCreamPreview() {
  const [view, setView] = useState<'store' | 'admin'>('store');

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b12] p-4 sm:p-5">
      {/* Subtle architectural backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[var(--accent)]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[var(--accent-2)]/10 blur-3xl"
      />

      {/* Preview Header */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-zinc-600" />
            <span className="h-2 w-2 rounded-full bg-zinc-600" />
            <span className="h-2 w-2 rounded-full bg-zinc-600" />
          </div>
          <span className="font-mono text-[10.5px] text-zinc-400">
            system-preview · php/mysql
          </span>
        </div>

        <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5 font-mono text-[10.5px]">
          <button
            type="button"
            onClick={() => setView('store')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
              view === 'store'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => setView('admin')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
              view === 'admin'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Admin RBAC
          </button>
        </div>
      </div>

      {/* Interactive Wireframe Content */}
      <div className="relative mt-4 flex-1">
        {view === 'store' ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                  <ShoppingBag className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-zinc-200">Catalog & Profile Flow</p>
                  <p className="font-mono text-[10px] text-zinc-500">Responsive Storefront UI</p>
                </div>
              </div>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                Session
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Flavor Item', accent: 'bg-[var(--accent-soft)]' },
                { label: 'Seasonal', accent: 'bg-[var(--accent-soft)]' },
                { label: 'Image Upload', accent: 'bg-[var(--accent-soft)]' },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5"
                >
                  <div
                    className={`flex h-12 items-center justify-center rounded-md ${card.accent}`}
                  >
                    <ImageIcon className="h-4 w-4 text-zinc-200/75" />
                  </div>
                  <p className="mt-2 truncate font-mono text-[10px] text-zinc-400">
                    {card.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-[11px] text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5 text-[var(--accent-bright)]" />
                Customer Messaging Module
              </span>
              <span className="font-mono text-[10px] text-zinc-500">MySQL</span>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-[var(--accent-bright)]/20 bg-[var(--accent-soft)] px-3 py-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-bright)]">
                <Shield className="h-3.5 w-3.5" />
                Role-Based Access Control
              </span>
              <span className="font-mono text-[10px] text-[var(--accent-bright)]">Admin Guard</span>
            </div>

            <div className="space-y-2 rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
              {[
                { module: 'User Accounts', icon: Users, tag: 'CRUD' },
                { module: 'Customer Messages', icon: MessageSquare, tag: 'Inbox' },
                { module: 'Session Auth', icon: Lock, tag: 'Secure' },
                { module: 'Relational Schema', icon: Database, tag: 'MySQL' },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.module}
                    className="flex items-center justify-between rounded-md bg-white/[0.025] px-2.5 py-1.5"
                  >
                    <span className="inline-flex items-center gap-2 text-xs text-zinc-300">
                      <Icon className="h-3.5 w-3.5 text-[var(--accent-bright)]" />
                      {row.module}
                    </span>
                    <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      {row.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Caption */}
      <p className="relative mt-4 font-mono text-[10px] text-zinc-500">
        Abstract architecture preview — toggle views to inspect modules.
      </p>
    </div>
  );
}

export function DriveGuardPreview() {
  const [mode, setMode] = useState<'EAR' | 'MAR'>('EAR');

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b12] p-4 sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-10 h-40 w-40 rounded-full bg-[var(--accent)]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-10 h-36 w-36 rounded-full bg-[var(--accent-2)]/10 blur-3xl"
      />

      <div className="relative flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2 font-mono text-[10.5px] text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>DriveGuard · Live Vision Pipeline</span>
        </div>
        <span className="rounded-md border border-emerald-400/20 bg-emerald-500/10 px-2 py-1 font-mono text-[10px] text-emerald-300">
          Webcam
        </span>
      </div>

      <div className="relative mt-3.5 grid grid-cols-2 gap-3">
        {[
          { id: 'EAR' as const, label: 'Eye Aspect Ratio', detail: 'Prolonged closure' },
          { id: 'MAR' as const, label: 'Mouth Aspect Ratio', detail: 'Yawning detection' },
        ].map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => setMode(item.id)}
            className={`rounded-lg border p-3 text-left transition-all ${
              mode === item.id
                ? 'border-[var(--accent-bright)]/40 bg-[var(--accent-soft)]'
                : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15'
            }`}
          >
            <span className="block font-mono text-[10.5px] text-[var(--accent-bright)]">{item.id}</span>
            <span className="mt-1 block text-xs font-medium text-zinc-200">{item.label}</span>
            <span className="mt-1 block text-[10.5px] text-zinc-500">{item.detail}</span>
          </button>
        ))}
      </div>

      <div className="relative mt-3.5 rounded-lg border border-white/[0.08] bg-white/[0.025] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--accent-bright)]">
            <Shield className="h-3 w-3" />
            Personalized Calibration
          </span>
          <span className="font-mono text-[10px] text-zinc-500">Temporal Logic</span>
        </div>
        <p className="mt-1.5 text-xs text-zinc-300">
          {mode === 'EAR'
            ? 'Tracks facial landmarks across frames before triggering an eye-closure alert.'
            : 'Monitors mouth landmarks over time to detect yawning without one-frame false alerts.'}
        </p>
      </div>
    </div>
  );
}

export function VeloopRewardsPreview() {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b12] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="font-mono text-[10.5px] text-zinc-400">VEloop · Rewards API</span>
        <span className="rounded-md border border-emerald-400/20 bg-emerald-500/10 px-2 py-1 font-mono text-[10px] text-emerald-300">Live</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {[
          ['5', 'Reward milestones'],
          ['5', 'Referral APIs'],
          ['JWT', 'Secure auth'],
          ['MongoDB', 'Persistent data'],
        ].map(([value, label]) => (
          <div key={label} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
            <Gift className="h-4 w-4 text-[var(--accent-bright)]" />
            <p className="mt-2 text-lg font-semibold text-zinc-100">{value}</p>
            <p className="mt-1 text-[10.5px] text-zinc-500">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-[10px] text-zinc-500">Transaction-safe processing · Fraud detection</p>
    </div>
  );
}

export function UberRidesPreview() {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b12] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="font-mono text-[10.5px] text-zinc-400">Uber Rides · Data Analysis</span>
        <span className="rounded-md border border-[var(--accent-bright)]/20 bg-[var(--accent-soft)] px-2 py-1 font-mono text-[10px] text-[var(--accent-bright)]">1,156 rows</span>
      </div>
      <div className="mt-4 flex flex-1 items-end gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] p-4">
        {[34, 58, 82, 66, 48, 72, 44].map((height, index) => (
          <div
            key={index}
            className="flex-1 rounded-t-sm bg-gradient-to-t from-[var(--accent)] to-[var(--accent-2)] opacity-80"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <p className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] text-zinc-500">
        <BarChart3 className="h-3.5 w-3.5 text-[var(--accent-bright)]" />
        Pandas · NumPy · Matplotlib · Seaborn
      </p>
    </div>
  );
}

export function ChaiBackendPreview() {
  const modules = [
    { label: 'Video API', icon: Video, value: '41 endpoints' },
    { label: 'Media Uploads', icon: Upload, value: 'Cloudinary' },
    { label: 'Community', icon: MessageSquare, value: 'Comments & likes' },
    { label: 'Data Layer', icon: Database, value: 'MongoDB + Mongoose' },
  ];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b12] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="font-mono text-[10.5px] text-zinc-400">Chai Backend · REST API</span>
        <span className="rounded-md border border-teal-400/20 bg-teal-500/10 px-2 py-1 font-mono text-[10px] text-teal-300">
          YouTube-style
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {modules.map(({ label, icon: Icon, value }) => (
          <div key={label} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
            <Icon className="h-4 w-4 text-teal-300" />
            <p className="mt-2 text-xs font-semibold text-zinc-200">{label}</p>
            <p className="mt-1 text-[10px] text-zinc-500">{value}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-[10px] text-zinc-500">
        Express.js · JWT auth · Multer · Postman docs
      </p>
    </div>
  );
}
