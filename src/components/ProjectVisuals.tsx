import { useState } from 'react';
import {
  CloudUpload,
  Database,
  Image as ImageIcon,
  Lock,
  MessageSquare,
  Shield,
  ShoppingBag,
  Users,
} from 'lucide-react';

export function IceCreamPreview() {
  const [view, setView] = useState<'store' | 'admin'>('store');

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b12] p-4 sm:p-5">
      {/* Subtle architectural backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-sky-500/15 blur-3xl"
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
                ? 'bg-indigo-500/25 text-indigo-200'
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
                ? 'bg-indigo-500/25 text-indigo-200'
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
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-500/15 text-indigo-300">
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
                { label: 'Flavor Item', accent: 'from-indigo-500/30 to-purple-500/10' },
                { label: 'Seasonal', accent: 'from-sky-500/30 to-indigo-500/10' },
                { label: 'Image Upload', accent: 'from-violet-500/25 to-sky-500/10' },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5"
                >
                  <div
                    className={`flex h-12 items-center justify-center rounded-md bg-gradient-to-br ${card.accent}`}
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
                <MessageSquare className="h-3.5 w-3.5 text-sky-400" />
                Customer Messaging Module
              </span>
              <span className="font-mono text-[10px] text-zinc-500">MySQL</span>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-3 py-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-200">
                <Shield className="h-3.5 w-3.5" />
                Role-Based Access Control
              </span>
              <span className="font-mono text-[10px] text-indigo-300">Admin Guard</span>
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
                      <Icon className="h-3.5 w-3.5 text-sky-400" />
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

const ENDPOINTS = [
  {
    method: 'POST',
    path: '/api/v1/users/login',
    detail: 'JWT authentication & secure session issuance',
    layer: 'Auth · Mongoose',
  },
  {
    method: 'POST',
    path: '/api/v1/videos',
    detail: 'Multer upload → Cloudinary media storage',
    layer: 'Multer · Cloudinary',
  },
  {
    method: 'PATCH',
    path: '/api/v1/videos/:id/publish',
    detail: 'Toggle publish / unpublish visibility state',
    layer: 'JWT · MongoDB',
  },
  {
    method: 'GET',
    path: '/api/v1/videos?query=&page=1',
    detail: 'Search, filtering, and paginated results',
    layer: 'Aggregation',
  },
  {
    method: 'POST',
    path: '/api/v1/playlists/:id/videos',
    detail: 'Comments, playlists, subscriptions, likes & tweets',
    layer: 'Relations',
  },
];

const methodStyles: Record<string, string> = {
  GET: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
  POST: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
  PATCH: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
};

export function YoutubeApiPreview() {
  const [selected, setSelected] = useState(1);
  const current = ENDPOINTS[selected];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0b12] p-4 sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-10 h-40 w-40 rounded-full bg-sky-500/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-10 h-36 w-36 rounded-full bg-indigo-500/20 blur-3xl"
      />

      {/* Header */}
      <div className="relative flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2 font-mono text-[10.5px] text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>REST API Blueprint · Express + MongoDB</span>
        </div>
        <CloudUpload className="h-3.5 w-3.5 text-sky-400" />
      </div>

      {/* Endpoint rows */}
      <div className="relative mt-3.5 space-y-1.5">
        {ENDPOINTS.map((ep, i) => {
          const active = i === selected;
          return (
            <button
              key={ep.path}
              type="button"
              onClick={() => setSelected(i)}
              className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left font-mono text-[11px] transition-all ${
                active
                  ? 'border-indigo-400/40 bg-indigo-500/10 text-zinc-100'
                  : 'border-white/[0.05] bg-white/[0.018] text-zinc-400 hover:border-white/15 hover:text-zinc-200'
              }`}
            >
              <span
                className={`shrink-0 rounded border px-1.5 py-0.5 text-[9.5px] font-semibold ${
                  methodStyles[ep.method]
                }`}
              >
                {ep.method}
              </span>
              <span className="truncate">{ep.path}</span>
            </button>
          );
        })}
      </div>

      {/* Active Route Pipeline Detail */}
      <div className="relative mt-3.5 rounded-lg border border-white/[0.08] bg-white/[0.025] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-indigo-300">
            <Lock className="h-3 w-3" />
            {current.layer}
          </span>
          <span className="font-mono text-[10px] text-zinc-500">Postman Verified</span>
        </div>
        <p className="mt-1.5 text-xs text-zinc-300">{current.detail}</p>
      </div>
    </div>
  );
}
