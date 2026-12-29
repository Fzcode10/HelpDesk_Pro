import type { ReactNode } from 'react';
import { Headphones, LifeBuoy, MessageCircle, Sparkles } from 'lucide-react';

export interface AuthPageLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500 text-white shadow-lg shadow-indigo-950/30">
        <Headphones className="h-5 w-5" aria-hidden="true" />
      </span>
      <span
        className={`text-lg font-semibold tracking-tight ${
          onDark ? 'text-white' : 'text-slate-950'
        }`}
      >
        HelpDesk{' '}
        <span className={onDark ? 'text-indigo-300' : 'text-indigo-600'}>
          Pro
        </span>
      </span>
    </div>
  );
}

export function AuthPageLayout({
  eyebrow,
  title,
  description,
  children,
}: AuthPageLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-slate-950 px-10 py-10 text-white lg:flex xl:px-14">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-32 -top-28 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="absolute -bottom-40 -left-28 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.12),transparent_55%)]" />
        </div>

        <div className="relative z-10">
          <Brand onDark />

          <div className="mt-28 max-w-xl xl:mt-36">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-wide text-indigo-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              CUSTOMER SUPPORT, SIMPLIFIED
            </div>
            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
              Every conversation,
              <br />
              handled with <span className="text-indigo-300">care.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
              A clear, thoughtful place to connect with support, follow requests,
              and find helpful answers.
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-200">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-slate-200">
                Helpful conversations
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-200">
                <LifeBuoy className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-slate-200">
                Support in one place
              </span>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-slate-400">
          HelpDesk Pro <span className="mx-2 text-slate-600">/</span> Customer
          support portal
        </p>
      </section>

      <main className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Brand />
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {description}
            </p>
            {children}
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            A better support experience starts here.
          </p>
        </div>
      </main>
    </div>
  );
}
