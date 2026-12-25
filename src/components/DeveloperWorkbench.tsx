import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Database, Lock, Server, Terminal } from 'lucide-react';

type TabKey = 'profile' | 'api' | 'stack';

const TABS: { key: TabKey; filename: string }[] = [
  { key: 'profile', filename: 'profile.ts' },
  { key: 'api', filename: 'reward.route.ts' },
  { key: 'stack', filename: 'stack.json' },
];

export function DeveloperWorkbench() {
  const [activeTab, setActiveTab] = useState<TabKey>('profile');

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.97, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.78, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[520px]"
    >
      {/* Ambient soft glow behind IDE card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 rounded-3xl bg-gradient-to-tr from-indigo-500/22 via-violet-500/12 to-sky-400/20 blur-2xl"
      />

      {/* Main Code Window with Magic UI Rotating BorderBeam */}
      <div className="border-beam relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c12] shadow-[0_28px_84px_-22px_rgba(0,0,0,0.88)]">
        {/* Window Top Chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.025] px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
            <Terminal className="h-3 w-3 text-indigo-400" />
            <span>hit-rudani / workspace</span>
          </div>
          <div className="w-10" />
        </div>

        {/* File Tabs */}
        <div className="flex overflow-x-auto border-b border-white/[0.07] bg-white/[0.015]">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`relative cursor-pointer whitespace-nowrap px-4 py-2.5 font-mono text-[12px] transition-colors ${
                  isActive
                    ? 'bg-[#0b0c12] text-indigo-300'
                    : 'text-zinc-500 hover:bg-white/[0.03] hover:text-zinc-300'
                }`}
              >
                {tab.filename}
                {isActive && (
                  <motion.span
                    layoutId="workbench-tab-line"
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-400 to-sky-400"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Code Content */}
        <div className="min-h-[268px] p-5 font-mono text-[12.5px] leading-[1.75] text-zinc-300 sm:text-[13px]">
          {activeTab === 'profile' && <ProfileCode />}
          {activeTab === 'api' && <ApiCode />}
          {activeTab === 'stack' && <StackCode />}
        </div>

        {/* Bottom Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-zinc-400">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              main
            </span>
            <span>UTF-8</span>
            <span className="hidden sm:inline">B.E. IT · CGPA 8.11</span>
          </div>
          <span className="text-indigo-300">Ahmedabad, IN</span>
        </div>
      </div>

      {/* Floating Architectural Chips */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-4 flex flex-wrap justify-between gap-2.5 sm:mt-0"
      >
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#12131c]/95 px-3 py-2 text-xs text-zinc-200 shadow-xl backdrop-blur-md sm:absolute sm:-bottom-5 sm:-left-5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-500/15 text-indigo-400">
            <Server className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="font-medium leading-none">REST APIs &amp; Auth</p>
            <p className="mt-1 font-mono text-[10px] text-zinc-400">Node · Express · JWT</p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#12131c]/95 px-3 py-2 text-xs text-zinc-200 shadow-xl backdrop-blur-md sm:absolute sm:-right-4 sm:-top-5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-500/15 text-sky-400">
            <Database className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="font-medium leading-none">Data Layer</p>
            <p className="mt-1 font-mono text-[10px] text-zinc-400">MongoDB · MySQL · PG</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Line({ n, children }: { n: number; children?: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="w-4 select-none text-right text-zinc-600">{n}</span>
      <div className="min-w-0 flex-1 break-words">{children}</div>
    </div>
  );
}

function ProfileCode() {
  return (
    <>
      <Line n={1}>
        <span className="text-violet-400">const</span>{' '}
        <span className="text-sky-300">developer</span> = {'{'}
      </Line>
      <Line n={2}>
        <span className="pl-4 text-zinc-400">name:</span>{' '}
        <span className="text-emerald-300">'Hit Rudani'</span>,
      </Line>
      <Line n={3}>
        <span className="pl-4 text-zinc-400">role:</span>{' '}
        <span className="text-emerald-300">'Full-Stack Web Developer'</span>,
      </Line>
      <Line n={4}>
        <span className="pl-4 text-zinc-400">degree:</span>{' '}
        <span className="text-emerald-300">'B.E. Information Technology'</span>,
      </Line>
      <Line n={5}>
        <span className="pl-4 text-zinc-400">cgpa:</span>{' '}
        <span className="text-amber-300">8.11</span>,
      </Line>
      <Line n={6}>
        <span className="pl-4 text-zinc-400">focus:</span> [
        <span className="text-emerald-300">'REST APIs'</span>,{' '}
        <span className="text-emerald-300">'Web Apps'</span>],
      </Line>
      <Line n={7}>
        <span className="pl-4 text-zinc-400">location:</span>{' '}
        <span className="text-emerald-300">'Ahmedabad, Gujarat'</span>,
      </Line>
      <Line n={8}>
        <span className="pl-4 text-zinc-400">status:</span>{' '}
        <span className="text-indigo-300">'Open to Opportunities'</span>
      </Line>
      <Line n={9}>{'}'}</Line>
      <Line n={10} />
      <Line n={11}>
        <span className="text-violet-400">export default</span>{' '}
        <span className="text-sky-300">developer</span>;
      </Line>
    </>
  );
}

function ApiCode() {
  return (
    <>
      <Line n={1}>
        <span className="text-zinc-500">// Example Express workflow pattern</span>
      </Line>
      <Line n={2}>
        <span className="text-sky-300">router</span>.
        <span className="text-indigo-300">post</span>(
      </Line>
      <Line n={3}>
        <span className="pl-4 text-emerald-300">'/rewards/claim'</span>,
      </Line>
      <Line n={4}>
        <span className="pl-4 text-amber-300">verifyJWT</span>,
      </Line>
      <Line n={5}>
        <span className="pl-4 text-amber-300">validateRequest</span>,
      </Line>
      <Line n={6}>
        <span className="pl-4 text-amber-300">checkDeviceRisk</span>,
      </Line>
      <Line n={7}>
        <span className="pl-4 text-violet-400">async</span> (req, res, next) {'=> {'}
      </Line>
      <Line n={8}>
        <span className="pl-8 text-violet-400">try</span> {'{'}
      </Line>
      <Line n={9}>
        <span className="pl-12 text-zinc-300">const result = await</span>{' '}
        <span className="text-sky-300">processTx</span>(req);
      </Line>
      <Line n={10}>
        <span className="pl-12 text-violet-400">return</span> res.status(
        <span className="text-amber-300">200</span>).json(result);
      </Line>
      <Line n={11}>
        <span className="pl-8">{'}'} catch (err) {'{ next(err); }'}</span>
      </Line>
      <Line n={12}>
        <span className="pl-4">{'}'}</span>
      </Line>
      <Line n={13}>);</Line>
    </>
  );
}

function StackCode() {
  return (
    <div className="space-y-3 pt-1">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-zinc-500">
        <Lock className="h-3 w-3 text-indigo-400" />
        <span>Verified Resume Stack</span>
      </div>
      {[
        { group: 'Frontend', items: 'JavaScript · React · HTML5 · CSS3 · Tailwind' },
        { group: 'Backend', items: 'Node.js · Express.js · PHP · REST APIs' },
        { group: 'Database', items: 'MongoDB · Mongoose · MySQL · PostgreSQL' },
        { group: 'Security', items: 'JWT · RBAC · Sessions · Validation' },
        { group: 'Cloud/Tools', items: 'Cloudinary · AWS S3 · Multer · Postman' },
      ].map((row) => (
        <div
          key={row.group}
          className="flex items-start justify-between gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2"
        >
          <span className="inline-flex shrink-0 items-center gap-1.5 text-indigo-300">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            {row.group}
          </span>
          <span className="text-right text-[11.5px] text-zinc-300">{row.items}</span>
        </div>
      ))}
    </div>
  );
}
