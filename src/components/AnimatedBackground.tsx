export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] animate-blob-a rounded-full bg-primary-300/30 blur-3xl dark:bg-primary-600/15" />
      <div className="absolute -right-40 top-1/4 h-[460px] w-[460px] animate-blob-b rounded-full bg-emerald-300/25 blur-3xl dark:bg-emerald-600/10" />
      <div
        className="absolute -bottom-32 left-1/4 h-[420px] w-[420px] animate-blob-a rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-700/10"
        style={{ animationDelay: '-9s' }}
      />
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage:
            'linear-gradient(rgba(2,132,199,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(2,132,199,0.045) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  );
}
