export function Divider({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-6 text-primary/70">
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-primary/50" />
      <span className="text-sm tracking-[0.2em]">{label ?? "❖"}</span>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-primary/50" />
    </div>
  );
}

export function SectionTitle({ overline, title }: { overline: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground sm:text-sm">
        {overline}
      </p>
      <h2 className="mt-3 font-display text-[2.35rem] leading-tight text-foreground sm:text-[2.75rem]">
        {title}
      </h2>
      <Divider />
    </div>
  );
}
