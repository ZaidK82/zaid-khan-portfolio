export default function ProjectVisual({ type, darkMode, compact = false }) {
  const shellClass = `overflow-hidden rounded-xl border ${
    darkMode
      ? 'border-slate-800 bg-slate-950/85 text-slate-200'
      : 'border-slate-200 bg-slate-50 text-slate-800'
  }`;

  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-500';
  const cardBg = darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200';

  if (type === 'billing') {
    return (
      <div className={shellClass} aria-label="Sanitized sample preview of Billing Software">
        <div
          className={`flex items-center justify-between border-b px-3 py-2 text-[10px] font-mono ${
            darkMode ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'
          }`}
        >
          <span className="font-semibold text-cyan-400">BILLING DASHBOARD · SAMPLE DATA</span>
          <span className={mutedText}>PDF · Inventory · Reports</span>
        </div>
        <div className={compact ? 'p-3 space-y-2.5' : 'p-4 space-y-3'}>
          <div className="grid grid-cols-3 gap-2">
            {[
              { k: 'Invoices (Sample)', v: '142' },
              { k: 'Stock SKUs', v: '380+' },
              { k: 'Reports', v: '4 Views' },
            ].map((stat) => (
              <div key={stat.k} className={`rounded-lg border px-2.5 py-1.5 ${cardBg}`}>
                <div className="font-mono text-xs font-bold text-cyan-400">{stat.v}</div>
                <div className={`truncate text-[10px] ${mutedText}`}>{stat.k}</div>
              </div>
            ))}
          </div>
          <div className={`rounded-lg border p-2.5 ${cardBg}`}>
            <div className="flex items-center justify-between text-[11px] font-medium">
              <span>INV-2026-0104 · Sample Customer</span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
                PDF Ready
              </span>
            </div>
            <div className={`mt-1.5 flex items-center justify-between font-mono text-[10px] ${mutedText}`}>
              <span>3 Line Items · Snapshot Pricing</span>
              <span>Stock Synced</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'marketpulse') {
    return (
      <div className={shellClass} aria-label="MarketPulse alert pipeline preview">
        <div
          className={`flex items-center justify-between border-b px-3 py-2 text-[10px] font-mono ${
            darkMode ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'
          }`}
        >
          <span className="font-semibold text-cyan-400">ALERT ENGINE · WATCHLIST</span>
          <span className={mutedText}>APScheduler · Discord</span>
        </div>
        <div className={compact ? 'p-3 space-y-2' : 'p-4 space-y-2.5'}>
          <div className={`flex items-center justify-between rounded-lg border px-3 py-2 ${cardBg}`}>
            <div>
              <div className="font-mono text-xs font-semibold">AAPL · close_price &gt; 150</div>
              <div className={`text-[10px] ${mutedText}`}>SMA · EMA · RSI · MACD</div>
            </div>
            <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] text-cyan-400">
              Cooldown OK
            </span>
          </div>
          <div className={`flex items-center justify-between rounded-lg border px-3 py-2 ${cardBg}`}>
            <span className={`font-mono text-[10px] ${mutedText}`}>
              yfinance → Rule Engine → Webhook Log
            </span>
            <span className="font-mono text-[10px] font-semibold text-emerald-400">
              63 Tests Pass
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'agrochain') {
    return (
      <div className={shellClass} aria-label="AgroChain multi-modal architecture diagram">
        <div
          className={`flex items-center justify-between border-b px-3 py-2 text-[10px] font-mono ${
            darkMode ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'
          }`}
        >
          <span className="font-semibold text-cyan-400">AGROCHAIN PIPELINE ARCHITECTURE</span>
          <span className={mutedText}>662 Districts · 61 Crops</span>
        </div>
        <div className={compact ? 'p-3 space-y-2' : 'p-4 space-y-2.5'}>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className={`rounded-lg border p-2 ${cardBg}`}>
              <div className="font-mono text-[10px] font-semibold text-cyan-400">Yield Router</div>
              <div className={`mt-0.5 text-[10px] ${mutedText}`}>R² up to 0.8903</div>
            </div>
            <div className={`rounded-lg border p-2 ${cardBg}`}>
              <div className="font-mono text-[10px] font-semibold text-cyan-400">Vision CNN</div>
              <div className={`mt-0.5 text-[10px] ${mutedText}`}>97.5% / 96.1%</div>
            </div>
            <div className={`rounded-lg border p-2 ${cardBg}`}>
              <div className="font-mono text-[10px] font-semibold text-cyan-400">FAISS + Web3</div>
              <div className={`mt-0.5 text-[10px] ${mutedText}`}>RAG + SHA-256</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={shellClass} aria-label="VAEFace Studio latent interpolation preview">
      <div
        className={`flex items-center justify-between border-b px-3 py-2 text-[10px] font-mono ${
          darkMode ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'
        }`}
      >
        <span className="font-semibold text-cyan-400">128D LATENT INTERPOLATION</span>
        <span className={mutedText}>PyTorch VAE · 50K CelebA</span>
      </div>
      <div className={compact ? 'p-3' : 'p-4'}>
        <div className="grid grid-cols-5 gap-1.5">
          {['z₀', '0.25', '0.50', '0.75', 'z₁'].map((step, i) => (
            <div
              key={step}
              className={`flex flex-col items-center justify-center rounded-lg border py-2.5 ${cardBg}`}
            >
              <div
                className="h-5 w-5 rounded-full"
                style={{
                  background: `linear-gradient(135deg, rgba(6,182,212,${0.35 + i * 0.15}), rgba(59,130,246,${0.9 - i * 0.1}))`,
                }}
              />
              <span className={`mt-1 font-mono text-[10px] ${mutedText}`}>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
