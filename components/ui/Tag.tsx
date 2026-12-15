export function Tag({ label }: { label: string }) {
  return (
    <li className="rounded-full border border-line bg-surface-2 px-3 py-1 text-sm text-muted">{label}</li>
  );
}
