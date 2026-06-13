type PlaceholderImageProps = {
  label: string;
  className?: string;
};

export function PlaceholderImage({ label, className = "" }: PlaceholderImageProps) {
  return (
    <div className={`placeholder-surface flex min-h-56 items-center justify-center rounded-lg border border-blue-100 ${className}`}>
      <div className="px-6 text-center">
        <div className="mx-auto mb-4 h-12 w-12 rounded-lg bg-white/80 shadow-sm" />
        <p className="text-sm font-semibold text-blue-900">{label}</p>
        <p className="mt-1 text-xs text-slate-500">Image placeholder</p>
      </div>
    </div>
  );
}
